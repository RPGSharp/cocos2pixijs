/**
 * PIXI.TilingSpriteRenderer —— 平铺精灵 WebGL 渲染（对照 pixi.js 31848-31977 行）
 *
 * simple（POT 全帧 REPEAT）/ 复杂（uMapCoord/uClampFrame/uClampOffset）两套 shader；
 * 注册为 WebGLRenderer 'tilingSprite' 插件。
 */
import { WRAP_MODES } from '../../../const'
import { Matrix } from '../../../math'
import { Quad } from '../../../quad/Quad'
import type { Quad as QuadType } from '../../../quad/Quad'
import { Shader } from '../../../shader/Shader'
import type { Shader as ShaderType } from '../../../shader/Shader'
import type { TilingSprite as TilingSpriteType } from '../../../extras/TilingSprite'
import { correctBlendMode, premultiplyTintToRgba } from '../../../utils'
import { ObjectRenderer } from '../ObjectRenderer'
import type { ObjectRenderer as ObjectRendererType } from '../ObjectRenderer'
import { WebGLRenderer } from '../WebGLRenderer'
import type { WebGLRenderer as WebGLRendererType } from '../WebGLRenderer'

const tempMat = new Matrix()

const TILING_VERT =
  'attribute vec2 aVertexPosition;\r\nattribute vec2 aTextureCoord;\r\n\r\nuniform mat3 projectionMatrix;\r\nuniform mat3 translationMatrix;\r\nuniform mat3 uTransform;\r\n\r\nvarying vec2 vTextureCoord;\r\n\r\nvoid main(void)\r\n{\r\n    gl_Position = vec4((projectionMatrix * translationMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);\r\n\r\n    vTextureCoord = (uTransform * vec3(aTextureCoord, 1.0)).xy;\r\n}\r\n'

const TILING_FRAG =
  'varying vec2 vTextureCoord;\r\n\r\nuniform sampler2D uSampler;\r\nuniform vec4 uColor;\r\nuniform mat3 uMapCoord;\r\nuniform vec4 uClampFrame;\r\nuniform vec2 uClampOffset;\r\n\r\nvoid main(void)\r\n{\r\n    vec2 coord = mod(vTextureCoord - uClampOffset, vec2(1.0, 1.0)) + uClampOffset;\r\n    coord = (uMapCoord * vec3(coord, 1.0)).xy;\r\n    coord = clamp(coord, uClampFrame.xy, uClampFrame.zw);\r\n\r\n    vec4 sample = texture2D(uSampler, coord);\r\n    gl_FragColor = sample * uColor;\r\n}\r\n'

const SIMPLE_FRAG =
  'varying vec2 vTextureCoord;\r\n\r\nuniform sampler2D uSampler;\r\nuniform vec4 uColor;\r\n\r\nvoid main(void)\r\n{\r\n    vec4 sample = texture2D(uSampler, vTextureCoord);\r\n    gl_FragColor = sample * uColor;\r\n}\r\n'

export interface TilingSpriteRenderer extends ObjectRendererType<WebGLRendererType> {
  shader: ShaderType | null
  simpleShader: ShaderType | null
  quad: QuadType | null
  onContextChange(): void
  render(ts: TilingSpriteType): void
}

export interface TilingSpriteRendererConstructor {
  new (renderer: WebGLRendererType): TilingSpriteRenderer
  (renderer: WebGLRendererType): void
  prototype: TilingSpriteRenderer
}

export const TilingSpriteRenderer = function (this: TilingSpriteRenderer, renderer: WebGLRendererType) {
  ObjectRenderer.call(this, renderer)

  this.shader = null
  this.simpleShader = null
  this.quad = null
} as TilingSpriteRendererConstructor

TilingSpriteRenderer.prototype = Object.create(ObjectRenderer.prototype)
TilingSpriteRenderer.prototype.constructor = TilingSpriteRenderer

TilingSpriteRenderer.prototype.onContextChange = function (this: TilingSpriteRenderer): void {
  const gl = this.renderer.gl

  this.shader = new Shader(gl, TILING_VERT, TILING_FRAG)
  this.simpleShader = new Shader(gl, TILING_VERT, SIMPLE_FRAG)

  this.renderer.bindVao(null)
  this.quad = new Quad(gl, this.renderer.state.attribState)
  this.quad.initVao(this.shader)
}

TilingSpriteRenderer.prototype.render = function (this: TilingSpriteRenderer, ts: TilingSpriteType): void {
  const renderer = this.renderer
  const quad = this.quad!

  renderer.bindVao(quad.vao)

  let vertices = quad.vertices

  vertices[0] = vertices[6] = ts._width * -ts.anchor.x
  vertices[1] = vertices[3] = ts._height * -ts.anchor.y

  vertices[2] = vertices[4] = ts._width * (1.0 - ts.anchor.x)
  vertices[5] = vertices[7] = ts._height * (1.0 - ts.anchor.y)

  if (ts.uvRespectAnchor) {
    vertices = quad.uvs

    vertices[0] = vertices[6] = -ts.anchor.x
    vertices[1] = vertices[3] = -ts.anchor.y

    vertices[2] = vertices[4] = 1.0 - ts.anchor.x
    vertices[5] = vertices[7] = 1.0 - ts.anchor.y
  }

  quad.upload()

  const tex = ts._texture
  const baseTex = tex.baseTexture
  const lt = ts.tileTransform.localTransform
  const uv = ts.uvTransform
  let isSimple = baseTex.isPowerOfTwo && tex.frame.width === baseTex.width && tex.frame.height === baseTex.height

  // 大平铺纹理自动强制 REPEAT
  if (isSimple) {
    if (!baseTex._glTextures[renderer.CONTEXT_UID]) {
      if (baseTex.wrapMode === WRAP_MODES.CLAMP) {
        baseTex.wrapMode = WRAP_MODES.REPEAT
      }
    } else {
      isSimple = baseTex.wrapMode !== WRAP_MODES.CLAMP
    }
  }

  const shader = isSimple ? this.simpleShader! : this.shader!

  renderer.bindShader(shader)

  const w = tex.width
  const h = tex.height
  const W = ts._width
  const H = ts._height

  tempMat.set((lt.a * w) / W, (lt.b * w) / H, (lt.c * h) / W, (lt.d * h) / H, lt.tx / W, lt.ty / H)

  tempMat.invert()
  if (isSimple) {
    tempMat.prepend(uv.mapCoord)
  } else {
    shader.uniforms.uMapCoord = uv.mapCoord.toArray(true)
    shader.uniforms.uClampFrame = uv.uClampFrame
    shader.uniforms.uClampOffset = uv.uClampOffset
  }

  shader.uniforms.uTransform = tempMat.toArray(true)
  shader.uniforms.uColor = premultiplyTintToRgba(ts.tint, ts.worldAlpha, shader.uniforms.uColor as Float32Array, baseTex.premultipliedAlpha)
  shader.uniforms.translationMatrix = ts.transform.worldTransform.toArray(true)

  shader.uniforms.uSampler = renderer.bindTexture(tex)

  renderer.setBlendMode(correctBlendMode(ts.blendMode, baseTex.premultipliedAlpha))

  quad.vao.draw(renderer.gl.TRIANGLES, 6, 0)
}

// 注册为 WebGLRenderer 'tilingSprite' 插件
WebGLRenderer.registerPlugin('tilingSprite', TilingSpriteRenderer as never)