/**
 * PIXI.FilterManager —— WebGL 滤镜管理器（对照 pixi.js 18692-19213 行）
 *
 * 关键语义：
 * - pushFilter：filterData 挂在 renderer._activeRenderTarget 上（filterStack 读取
 *   在 4.5.4 中恒为 undefined，每次新建栈）；resolution 量化 `(v*res|0)/res`；
 *   autoFit 先 fit 到 stack[0].destinationFrame 再 pad；
 * - popFilter：单滤镜直接 apply 到上一层 renderTarget；多滤镜 flip/flop 交替；
 * - applyFilter：shaderCache 按 glShaderKey 复用；quad.initVao 仅首次；
 *   clear 时临时关 scissor；output 命中 scissorRenderTarget 时重推 scissor；
 *   TEXTURE0 留给输入纹理，结束后恢复空纹理；
 * - syncUniforms：textureCount 从 1 起；filterArea/filterClamp 由管理器直接填充；
 *   sampler2D 区分 Texture（baseTexture）与 RenderTarget（texture.bind）；
 *   mat3 检测 .a → toArray(true)；vec2 检测 .x → Float32Array；
 *   float 分支保留原版 `value !== uniformData[i]` 比较（恒真，忠实移植）；
 * - getPotRenderTarget：nextPow2 + 16 位打包 key 池化，resolution 手动微调。
 *
 * MV 耦合：WindowLayer.renderWebGL 依赖 pushFilter/popFilter 与
 * _activeRenderTarget.projectionMatrix/sourceFrame（见 rpg_core.js 7113-7155 行）。
 */
import { Rectangle } from '../../geometry/Rectangle'
import type { Rectangle as RectangleType } from '../../geometry/Rectangle'
import type { Matrix as MatrixType } from '../../math/Matrix'
import type { DisplayObject as DisplayObjectType } from '../../display/DisplayObject'
import type { Sprite as SpriteType } from '../../display/Sprite'
import type { BaseTexture as BaseTextureType } from '../../textures/BaseTexture'
import type { GLTexture as GLTextureType } from '../../glCore/GLTexture'
import { Quad } from '../../quad/Quad'
import type { Quad as QuadType } from '../../quad/Quad'
import { Shader } from '../../shader/Shader'
import type { Shader as ShaderType } from '../../shader/Shader'
import type { Filter as FilterType } from '../../filters/Filter'
import {
  calculateScreenSpaceMatrix,
  calculateNormalizedScreenSpaceMatrix,
  calculateSpriteMatrix,
} from '../../filters/filterTransforms'
import { nextPow2 } from '../../utils/bit-twiddle'
import { WebGLManager } from './WebGLManager'
import type { WebGLRenderer as WebGLRendererType } from './WebGLRenderer'
import { RenderTarget } from './RenderTarget'
import type { RenderTarget as RenderTargetType } from './RenderTarget'

/** 单层滤镜状态（对照 pixi.js 18692-18705 行） */
export interface FilterState {
  renderTarget: RenderTargetType | null
  sourceFrame: RectangleType
  destinationFrame: RectangleType
  filters: FilterType[]
  target: DisplayObjectType | null
  resolution: number
}

export const FilterState = function (this: FilterState) {
  this.renderTarget = null
  this.sourceFrame = new Rectangle()
  this.destinationFrame = new Rectangle()
  this.filters = []
  this.target = null
  this.resolution = 1
} as { new (): FilterState; (): void; prototype: FilterState }

/** 渲染目标上的滤镜栈数据 */
export interface FilterData {
  index: number
  stack: FilterState[]
}

export interface FilterManager extends WebGLManager<WebGLRendererType> {
  gl: WebGLRenderingContext
  quad: QuadType
  shaderCache: Record<string | number, ShaderType>
  pool: Record<number, RenderTargetType[]>
  filterData: FilterData | null
  pushFilter(target: DisplayObjectType, filters: FilterType[]): void
  popFilter(): void
  applyFilter(filter: FilterType, input: RenderTargetType, output: RenderTargetType, clear?: boolean): void
  syncUniforms(shader: ShaderType, filter: FilterType): void
  getRenderTarget(clear?: boolean, resolution?: number): RenderTargetType
  returnRenderTarget(renderTarget: RenderTargetType): void
  calculateScreenSpaceMatrix(outputMatrix: MatrixType): MatrixType
  calculateNormalizedScreenSpaceMatrix(outputMatrix: MatrixType): MatrixType
  calculateSpriteMatrix(outputMatrix: MatrixType, sprite: SpriteType): MatrixType
  destroy(): void
  getPotRenderTarget(gl: WebGLRenderingContext, minWidth: number, minHeight: number, resolution: number): RenderTargetType
  emptyPool(): void
  freePotRenderTarget(renderTarget: RenderTargetType): void
}

export interface FilterManagerConstructor {
  new (renderer: WebGLRendererType): FilterManager
  (renderer: WebGLRendererType): void
  prototype: FilterManager
}

export const FilterManager = function (this: FilterManager, renderer: WebGLRendererType) {
  WebGLManager.call(this, renderer)

  this.gl = this.renderer.gl
  // 精灵遮罩滤镜同样走 quad 管线
  this.quad = new Quad(this.gl, renderer.state.attribState)

  this.shaderCache = {}
  this.pool = {}

  this.filterData = null
} as FilterManagerConstructor

FilterManager.prototype = Object.create(WebGLManager.prototype)
FilterManager.prototype.constructor = FilterManager

FilterManager.prototype.pushFilter = function (this: FilterManager, target: DisplayObjectType, filters: FilterType[]): void {
  const renderer = this.renderer

  let filterData = this.filterData

  if (!filterData) {
    // 原版读取 filterStack（RenderTarget 上不存在该属性，恒 undefined）→ 新建栈
    filterData = (renderer._activeRenderTarget as unknown as { filterStack?: FilterData }).filterStack || null

    const filterState = new FilterState()

    // 注意：sourceFrame 与 destinationFrame 指向同一 Rectangle（原版语义）
    filterState.sourceFrame = filterState.destinationFrame = renderer._activeRenderTarget.size
    filterState.renderTarget = renderer._activeRenderTarget

    renderer._activeRenderTarget.filterData = filterData = {
      index: 0,
      stack: [filterState],
    }

    this.filterData = filterData
  }

  // 取当前滤镜状态（栈复用）
  let currentState = filterData.stack[++filterData.index]

  if (!currentState) {
    currentState = filterData.stack[filterData.index] = new FilterState()
  }

  // 以第一个滤镜的 resolution 为准
  const resolution = filters[0].resolution
  const padding = filters[0].padding | 0
  const targetBounds = target.filterArea || target.getBounds(true)
  const sourceFrame = currentState.sourceFrame
  const destinationFrame = currentState.destinationFrame

  // resolution 量化（原版位运算语义）
  sourceFrame.x = ((targetBounds.x * resolution) | 0) / resolution
  sourceFrame.y = ((targetBounds.y * resolution) | 0) / resolution
  sourceFrame.width = ((targetBounds.width * resolution) | 0) / resolution
  sourceFrame.height = ((targetBounds.height * resolution) | 0) / resolution

  if (filterData.stack[0].renderTarget!.transform) {
    // TODO 原版此处留空：应围绕 transform 拟合矩形
  } else if (filters[0].autoFit) {
    sourceFrame.fit(filterData.stack[0].destinationFrame)
  }

  // 先 fit 到屏幕再 pad，避免裁切边缘的怪异副作用
  sourceFrame.pad(padding)

  destinationFrame.width = sourceFrame.width
  destinationFrame.height = sourceFrame.height

  const renderTarget = this.getPotRenderTarget(renderer.gl, sourceFrame.width, sourceFrame.height, resolution)

  currentState.target = target
  currentState.filters = filters
  currentState.resolution = resolution
  currentState.renderTarget = renderTarget

  // 绑定渲染目标，把内容画到左上角
  renderTarget.setFrame(destinationFrame, sourceFrame)

  renderer.bindRenderTarget(renderTarget)
  renderTarget.clear()
}

FilterManager.prototype.popFilter = function (this: FilterManager): void {
  const filterData = this.filterData!

  const lastState = filterData.stack[filterData.index - 1]
  const currentState = filterData.stack[filterData.index]

  this.quad.map(currentState.renderTarget!.size, currentState.sourceFrame).upload()

  const filters = currentState.filters

  if (filters.length === 1) {
    filters[0].apply(this, currentState.renderTarget, lastState.renderTarget, false, currentState)
    this.freePotRenderTarget(currentState.renderTarget!)
  } else {
    let flip = currentState.renderTarget!
    let flop = this.getPotRenderTarget(this.renderer.gl, currentState.sourceFrame.width, currentState.sourceFrame.height, currentState.resolution)

    flop.setFrame(currentState.destinationFrame, currentState.sourceFrame)

    // 绘制前先清空
    flop.clear()

    let i = 0

    for (i = 0; i < filters.length - 1; ++i) {
      filters[i].apply(this, flip, flop, true, currentState)

      const t = flip

      flip = flop
      flop = t
    }

    filters[i].apply(this, flip, lastState.renderTarget, false, currentState)

    this.freePotRenderTarget(flip)
    this.freePotRenderTarget(flop)
  }

  filterData.index--

  if (filterData.index === 0) {
    this.filterData = null
  }
}

FilterManager.prototype.applyFilter = function (this: FilterManager, filter: FilterType, input: RenderTargetType, output: RenderTargetType, clear?: boolean): void {
  const renderer = this.renderer
  const gl = renderer.gl

  let shader = filter.glShaders[renderer.CONTEXT_UID] as ShaderType | undefined

  // 着色器缓存
  if (!shader) {
    if (filter.glShaderKey) {
      shader = this.shaderCache[filter.glShaderKey]

      if (!shader) {
        shader = new Shader(this.gl, filter.vertexSrc, filter.fragmentSrc)

        filter.glShaders[renderer.CONTEXT_UID] = this.shaderCache[filter.glShaderKey] = shader
      }
    } else {
      shader = filter.glShaders[renderer.CONTEXT_UID] = new Shader(this.gl, filter.vertexSrc, filter.fragmentSrc)
    }

    // 仅首次需要初始化 quad 的 VAO
    renderer.bindVao(null)

    this.quad.initVao(shader)
  }

  renderer.bindVao(this.quad.vao)

  renderer.bindRenderTarget(output)

  if (clear) {
    gl.disable(gl.SCISSOR_TEST)
    renderer.clear()
    gl.enable(gl.SCISSOR_TEST)
  }

  // 输出目标正被 scissor 遮罩时，重推 scissor 状态
  if (output === renderer.maskManager.scissorRenderTarget) {
    renderer.maskManager.pushScissorMask(null, renderer.maskManager.scissorData!)
  }

  renderer.bindShader(shader)

  // 腾出 0 号纹理单元；不恢复原纹理（syncUniforms 可能把它绑到别的槽位）
  const tex = this.renderer.emptyTextures[0]

  this.renderer.boundTextures[0] = tex
  // 同步滤镜 uniforms 到 GLSL
  this.syncUniforms(shader, filter)

  renderer.state.setBlendMode(filter.blendMode)

  gl.activeTexture(gl.TEXTURE0)
  gl.bindTexture(gl.TEXTURE_2D, input.texture!.texture)

  this.quad.vao.draw(this.renderer.gl.TRIANGLES, 6, 0)

  gl.bindTexture(gl.TEXTURE_2D, (tex._glTextures[this.renderer.CONTEXT_UID] as GLTextureType).texture)
}

FilterManager.prototype.syncUniforms = function (this: FilterManager, shader: ShaderType, filter: FilterType): void {
  const uniformData = filter.uniformData
  const uniforms = filter.uniforms

  // 0 号单元留给输入纹理，从 1 开始
  let textureCount = 1
  let currentState: FilterState | undefined

  // filterArea/filterClamp 由 FilterManager 直接处理，不出现在 uniformData 中
  if (shader.uniforms.filterArea) {
    currentState = this.filterData!.stack[this.filterData!.index]

    const filterArea = shader.uniforms.filterArea as number[]

    filterArea[0] = currentState.renderTarget!.size.width
    filterArea[1] = currentState.renderTarget!.size.height
    filterArea[2] = currentState.sourceFrame.x
    filterArea[3] = currentState.sourceFrame.y

    shader.uniforms.filterArea = filterArea
  }

  // 位移滤镜用它把纹理坐标夹在 filterArea 内
  if (shader.uniforms.filterClamp) {
    currentState = currentState || this.filterData!.stack[this.filterData!.index]

    const filterClamp = shader.uniforms.filterClamp as number[]

    filterClamp[0] = 0
    filterClamp[1] = 0
    filterClamp[2] = (currentState.sourceFrame.width - 1) / currentState.renderTarget!.size.width
    filterClamp[3] = (currentState.sourceFrame.height - 1) / currentState.renderTarget!.size.height

    shader.uniforms.filterClamp = filterClamp
  }

  for (const i in uniformData) {
    if (uniformData[i].type === 'sampler2D' && uniforms[i] !== 0) {
      const value = uniforms[i] as { baseTexture?: BaseTextureType; texture?: GLTextureType }

      if (value.baseTexture) {
        shader.uniforms[i] = this.renderer.bindTexture(value.baseTexture, textureCount)
      } else {
        shader.uniforms[i] = textureCount

        // renderTarget 也可以作为采样源
        const gl = this.renderer.gl

        this.renderer.boundTextures[textureCount] = this.renderer.emptyTextures[textureCount]
        gl.activeTexture(gl.TEXTURE0 + textureCount)

        value.texture!.bind()
      }

      textureCount++
    } else if (uniformData[i].type === 'mat3') {
      const value = uniforms[i] as MatrixType

      // PIXI 矩阵 → 列-major 数组
      if (value.a !== undefined) {
        shader.uniforms[i] = value.toArray(true)
      } else {
        shader.uniforms[i] = uniforms[i]
      }
    } else if (uniformData[i].type === 'vec2') {
      const value = uniforms[i] as { x?: number; y?: number }

      // PIXI Point → Float32Array
      if (value.x !== undefined) {
        const val = (shader.uniforms[i] as Float32Array) || new Float32Array(2)

        val[0] = value.x!
        val[1] = value.y!
        shader.uniforms[i] = val
      } else {
        shader.uniforms[i] = uniforms[i]
      }
    } else if (uniformData[i].type === 'float') {
      // 原版比较 value !== uniformData[i]（对象），恒真 → 每次都上传（忠实保留）
      if (shader.uniforms.data[i].value !== uniformData[i]) {
        shader.uniforms[i] = uniforms[i]
      }
    } else {
      shader.uniforms[i] = uniforms[i]
    }
  }
}

FilterManager.prototype.getRenderTarget = function (this: FilterManager, _clear?: boolean, resolution?: number): RenderTargetType {
  const currentState = this.filterData!.stack[this.filterData!.index]
  const renderTarget = this.getPotRenderTarget(this.renderer.gl, currentState.sourceFrame.width, currentState.sourceFrame.height, resolution || currentState.resolution)

  renderTarget.setFrame(currentState.destinationFrame, currentState.sourceFrame)

  return renderTarget
}

FilterManager.prototype.returnRenderTarget = function (this: FilterManager, renderTarget: RenderTargetType): void {
  this.freePotRenderTarget(renderTarget)
}

FilterManager.prototype.calculateScreenSpaceMatrix = function (this: FilterManager, outputMatrix: MatrixType): MatrixType {
  const currentState = this.filterData!.stack[this.filterData!.index]

  return calculateScreenSpaceMatrix(outputMatrix, currentState.sourceFrame, currentState.renderTarget!.size)
}

FilterManager.prototype.calculateNormalizedScreenSpaceMatrix = function (this: FilterManager, outputMatrix: MatrixType): MatrixType {
  const currentState = this.filterData!.stack[this.filterData!.index]

  return calculateNormalizedScreenSpaceMatrix(outputMatrix, currentState.sourceFrame, currentState.renderTarget!.size)
}

FilterManager.prototype.calculateSpriteMatrix = function (this: FilterManager, outputMatrix: MatrixType, sprite: SpriteType): MatrixType {
  const currentState = this.filterData!.stack[this.filterData!.index]

  return calculateSpriteMatrix(outputMatrix, currentState.sourceFrame, currentState.renderTarget!.size, sprite)
}

FilterManager.prototype.destroy = function (this: FilterManager): void {
  this.shaderCache = {}
  this.emptyPool()
}

FilterManager.prototype.getPotRenderTarget = function (this: FilterManager, gl: WebGLRenderingContext, minWidth: number, minHeight: number, resolution: number): RenderTargetType {
  minWidth = nextPow2(minWidth * resolution)
  minHeight = nextPow2(minHeight * resolution)

  // 16 位打包 key（原版语义）
  const key = ((minWidth & 0xffff) << 16) | (minHeight & 0xffff)

  if (!this.pool[key]) {
    this.pool[key] = []
  }

  let renderTarget = this.pool[key].pop()

  // 创建渲染目标会绑定纹理，先保护 0 号单元
  if (!renderTarget) {
    const tex = this.renderer.boundTextures[0]

    gl.activeTexture(gl.TEXTURE0)

    renderTarget = new RenderTarget(gl, minWidth, minHeight, null, 1)

    // 恢复原纹理
    gl.bindTexture(gl.TEXTURE_2D, (tex._glTextures[this.renderer.CONTEXT_UID] as GLTextureType).texture)
  }

  // 手动微调 resolution：只改分辨率语义，不改帧缓冲尺寸
  renderTarget.resolution = resolution
  renderTarget.defaultFrame.width = renderTarget.size.width = minWidth / resolution
  renderTarget.defaultFrame.height = renderTarget.size.height = minHeight / resolution

  return renderTarget
}

FilterManager.prototype.emptyPool = function (this: FilterManager): void {
  for (const i in this.pool) {
    const textures = this.pool[i]

    if (textures) {
      for (let j = 0; j < textures.length; j++) {
        textures[j].destroy()
      }
    }
  }

  this.pool = {}
}

FilterManager.prototype.freePotRenderTarget = function (this: FilterManager, renderTarget: RenderTargetType): void {
  const minWidth = renderTarget.size.width * renderTarget.resolution
  const minHeight = renderTarget.size.height * renderTarget.resolution
  const key = ((minWidth & 0xffff) << 16) | (minHeight & 0xffff)

  this.pool[key].push(renderTarget)
}