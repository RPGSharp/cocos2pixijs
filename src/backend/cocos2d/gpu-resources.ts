/**
 * WebGL GPU 资源原语（经 cocos2d 封装）
 *
 * - compileProgram：cc.GLProgram.initWithString + link（自动注入 precision 与内置 uniform），
 *   自行校验 LINK_STATUS（cc 默认 debugMode=0 不校验）；
 * - uploadTexture：cc.Texture2D.initWithElement + handleLoadedTexture(true)，
 *   默认预乘 alpha（与 PIXI 普通纹理一致），返回原生句柄 getName()；
 * - createRenderTarget：cc.RenderTexture 作 FBO 工厂；cc 默认把 NPOT 填充为 POT，
 *   而 PIXI 语义要求精确尺寸，故重建精确尺寸的颜色附件；不用 begin/end（强耦合 director/矩阵栈）。
 */
import type { RenderTargetHandle } from '../RenderBackend'
import { getCc } from './cc-access'
import type { CcTexture2D } from './cc-access'
import { syncCcStateCache } from './state-sync'

const ccTextureBySource = new WeakMap<TexImageSource, CcTexture2D>()

/**
 * 编译链接着色器（precision 由 cc.GLProgram 注入，调用方不要重复注入）
 */
export function compileProgram(gl: WebGLRenderingContext, vertexSrc: string, fragmentSrc: string): WebGLProgram {
  const cc = getCc()
  const prog = new cc.GLProgram()

  if (!prog.initWithString(vertexSrc, fragmentSrc)) {
    throw new Error('着色器编译失败（cc.GLProgram.initWithString 返回 false）')
  }

  prog.link()

  const handle = prog.getProgram()

  // cc 默认不校验链接状态，自行检查
  if (!gl.getProgramParameter(handle, gl.LINK_STATUS)) {
    const log = gl.getProgramInfoLog(handle)

    gl.deleteProgram(handle)
    throw new Error('着色器链接失败: ' + log)
  }

  return handle
}

/**
 * 上传纹理（预乘 alpha），返回原生 WebGLTexture
 */
export function uploadTexture(_gl: WebGLRenderingContext, source: TexImageSource): WebGLTexture {
  const cc = getCc()
  const tex = new cc.Texture2D()

  tex.initWithElement(source as CanvasImageSource)
  tex.handleLoadedTexture(true)

  ccTextureBySource.set(source, tex)

  const handle = tex.getName()

  if (!handle) {
    throw new Error('纹理上传失败：未获得原生句柄（cc.game._rendererInitialized 是否已置位？）')
  }

  // handleLoadedTexture 经 cc.glBindTexture2D 改写了状态缓存
  syncCcStateCache()

  return handle
}

/**
 * 重上传纹理（源内容/尺寸变化后）
 */
export function refreshTexture(gl: WebGLRenderingContext, source: TexImageSource): WebGLTexture {
  const tex = ccTextureBySource.get(source)

  if (!tex) {
    return uploadTexture(gl, source)
  }

  tex.handleLoadedTexture(true)
  syncCcStateCache()

  return tex.getName()!
}

/**
 * 创建精确尺寸的离屏渲染目标
 */
export function createRenderTarget(gl: WebGLRenderingContext, width: number, height: number): RenderTargetHandle {
  const cc = getCc()
  const rt = new cc.RenderTexture(width, height, undefined, 0)
  const cmd = rt._renderCmd
  const framebuffer = cmd._fBO
  const oldTexture = rt._texture._webTextureObj!

  // cc 默认 NPOT→POT 填充；PIXI 语义要求精确尺寸 → 重建颜色附件
  const prevFbo = gl.getParameter(gl.FRAMEBUFFER_BINDING) as WebGLFramebuffer | null
  const prevTex = gl.getParameter(gl.TEXTURE_BINDING_2D) as WebGLTexture | null

  const texture = gl.createTexture()!

  gl.bindTexture(gl.TEXTURE_2D, texture)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)

  gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer)
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0)

  gl.deleteTexture(oldTexture)

  // 恢复绑定
  gl.bindFramebuffer(gl.FRAMEBUFFER, prevFbo)
  gl.bindTexture(gl.TEXTURE_2D, prevTex)
  syncCcStateCache()

  return {
    framebuffer,
    texture,
    dispose(): void {
      gl.deleteFramebuffer(framebuffer)
      gl.deleteTexture(texture)
      if (cmd._depthRenderBuffer) {
        gl.deleteRenderbuffer(cmd._depthRenderBuffer)
      }
      syncCcStateCache()
    },
  }
}