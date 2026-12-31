/**
 * PIXI.WebGLRenderer —— WebGL 渲染器（对照 pixi.js 17237-17956 行）
 *
 * 关键语义：
 * - 构造顺序：SystemRenderer → maskManager/stencilManager/emptyRenderer → initPlugins
 *   → gl 创建 → CONTEXT_UID → state → _initContext（textureManager/textureGC/rootRenderTarget
 *   → 空纹理填充 → emit('context') → resize）→ filterManager → drawModes；
 * - 保留库 TileRenderer/PictureRenderer 的 onContextChange 依赖 emit('context') 时机；
 * - bindShader 同 shader 短路 + autoProject!==false 写 projectionMatrix；
 * - bindTexture forceLocation 语义 + 槽位扫描 + touched 更新；
 * - gl 创建后挂载 cocos2d 后端（共享上下文，不启动主循环）。
 */
import { RENDERER_TYPE } from '../../const'
import { glCore } from '../../glCore'
import { VertexArrayObject } from '../../glCore/VertexArrayObject'
import type { VertexArrayObject as VertexArrayObjectType } from '../../glCore/VertexArrayObject'
import { GLTexture } from '../../glCore/GLTexture'
import type { DisplayObject as DisplayObjectType } from '../../display/DisplayObject'
import type { Matrix as MatrixType } from '../../math/Matrix'
import { BaseTexture } from '../../textures/BaseTexture'
import type { BaseTexture as BaseTextureType } from '../../textures/BaseTexture'
import type { Texture as TextureType } from '../../textures/Texture'
import type { RenderTexture as RenderTextureType } from '../../textures/RenderTexture'
import type { Shader as ShaderType } from '../../shader/Shader'
import { pluginTarget } from '../../utils/pluginTarget'
import { attachCocos2dWebGL } from '../../backend/cocos2d/init'
import { syncCcStateCache } from '../../backend/cocos2d/state-sync'
import { SystemRenderer } from '../SystemRenderer'
import type { SystemRenderer as SystemRendererType, RendererOptions } from '../SystemRenderer'
import { mapWebGLDrawModesToPixi } from './blendModes'
import { FilterManager, MaskManager, StencilManager } from './managers'
import type { FilterManager as FilterManagerType, MaskManager as MaskManagerType, StencilManager as StencilManagerType } from './managers'
import { ObjectRenderer } from './ObjectRenderer'
import type { ObjectRenderer as ObjectRendererType } from './ObjectRenderer'
import { RenderTarget } from './RenderTarget'
import type { RenderTarget as RenderTargetType } from './RenderTarget'
import { TextureGarbageCollector } from './TextureGC'
import type { TextureGarbageCollector as TextureGCType } from './TextureGC'
import { TextureManager } from './TextureManager'
import type { TextureManager as TextureManagerType } from './TextureManager'
import { WebGLState } from './WebGLState'
import type { WebGLState as WebGLStateType } from './WebGLState'

let CONTEXT_UID = 0

export interface WebGLRenderer extends SystemRendererType {
  legacy: boolean
  handleContextLost: (event: Event) => void
  handleContextRestored: () => void
  _contextOptions: WebGLContextAttributes
  maskManager: MaskManagerType
  stencilManager: StencilManagerType
  emptyRenderer: ObjectRendererType
  currentRenderer: ObjectRendererType
  gl: WebGLRenderingContext
  CONTEXT_UID: number
  state: WebGLStateType
  renderingToScreen: boolean
  boundTextures: BaseTextureType[]
  emptyTextures: BaseTextureType[]
  _activeShader: ShaderType | null
  _activeVao: VertexArrayObjectType | null
  _activeRenderTarget: RenderTargetType
  rootRenderTarget: RenderTargetType
  textureManager: TextureManagerType
  textureGC: TextureGCType
  filterManager: FilterManagerType
  drawModes: Record<number, number>
  _nextTextureLocation: number
  plugins: Record<string, { render(target: unknown): void; destroy?(): void }>
  initPlugins(): void
  destroyPlugins(): void
  _initContext(): void
  render(displayObject: DisplayObjectType, renderTexture?: RenderTextureType, clear?: boolean, transform?: MatrixType, skipUpdateTransform?: boolean): void
  setObjectRenderer(objectRenderer: ObjectRendererType): void
  flush(): void
  resize(screenWidth: number, screenHeight: number): void
  setBlendMode(blendMode: number): void
  clear(clearColor?: number[]): void
  setTransform(matrix: MatrixType): void
  clearRenderTexture(renderTexture: RenderTextureType, clearColor?: number[]): WebGLRenderer
  bindRenderTexture(renderTexture?: RenderTextureType, transform?: MatrixType): WebGLRenderer
  bindRenderTarget(renderTarget: RenderTargetType): WebGLRenderer
  bindShader(shader: ShaderType, autoProject?: boolean): WebGLRenderer
  bindTexture(texture?: BaseTextureType | TextureType | null, location?: number, forceLocation?: boolean): number
  unbindTexture(texture: BaseTextureType): WebGLRenderer
  createVao(): VertexArrayObjectType
  bindVao(vao: VertexArrayObjectType | null): WebGLRenderer
  reset(): WebGLRenderer
  destroy(removeView?: boolean): void
}

export interface WebGLRendererConstructor {
  new (options?: RendererOptions | number, arg2?: number | RendererOptions, arg3?: RendererOptions): WebGLRenderer
  (options?: RendererOptions | number, arg2?: number | RendererOptions, arg3?: RendererOptions): void
  prototype: WebGLRenderer
  registerPlugin(pluginName: string, ctor: new (renderer: unknown) => { destroy?(): void }): void
  __plugins: Record<string, new (renderer: unknown) => { destroy?(): void }>
}

export const WebGLRenderer = function (
  this: WebGLRenderer,
  options?: RendererOptions | number,
  arg2?: number | RendererOptions,
  arg3?: RendererOptions,
) {
  SystemRenderer.call(this, 'WebGL', options, arg2, arg3)

  this.legacy = !!this.options.legacy

  if (this.legacy) {
    VertexArrayObject.FORCE_NATIVE = true
  }

  this.type = RENDERER_TYPE.WEBGL

  this.handleContextLost = this.handleContextLost.bind(this)
  this.handleContextRestored = this.handleContextRestored.bind(this)

  this.view.addEventListener('webglcontextlost', this.handleContextLost, false)
  this.view.addEventListener('webglcontextrestored', this.handleContextRestored, false)

  this._contextOptions = {
    alpha: this.transparent,
    antialias: this.options.antialias,
    premultipliedAlpha: this.transparent && this.transparent !== ('notMultiplied' as unknown as boolean),
    stencil: true,
    preserveDrawingBuffer: this.options.preserveDrawingBuffer,
    powerPreference: this.options.powerPreference as WebGLPowerPreference,
  }

  this._backgroundColorRgba[3] = this.transparent ? 0 : 1

  this.maskManager = new MaskManager(this)
  this.stencilManager = new StencilManager(this)

  this.emptyRenderer = new ObjectRenderer(this)
  this.currentRenderer = this.emptyRenderer

  // 插件先于 gl 初始化（保留库注册依赖）
  this.initPlugins()

  if (this.options.context) {
    // 外部上下文：校验 stencil
    const attrs = (this.options.context as WebGLRenderingContext).getContextAttributes()

    if (attrs && !attrs.stencil) {
      console.warn('Provided WebGL context does not have a stencil buffer, masks may not render correctly')
    }
  }

  this.gl = (this.options.context as WebGLRenderingContext) || glCore.createContext(this.view, this._contextOptions)

  this.CONTEXT_UID = CONTEXT_UID++

  this.state = new WebGLState(this.gl)

  this.renderingToScreen = true

  this.boundTextures = null as unknown as BaseTextureType[]
  this._activeShader = null
  this._activeVao = null
  this._activeRenderTarget = null as unknown as RenderTargetType

  // 挂载 cocos2d 后端（共享同一 GL 上下文，不启动主循环）
  attachCocos2dWebGL(this.gl, this.view)

  this._initContext()

  this.filterManager = new FilterManager(this)

  this.drawModes = mapWebGLDrawModesToPixi(this.gl)

  this._nextTextureLocation = 0

  this.setBlendMode(0)
} as WebGLRendererConstructor

WebGLRenderer.prototype = Object.create(SystemRenderer.prototype)
WebGLRenderer.prototype.constructor = WebGLRenderer

WebGLRenderer.prototype._initContext = function (this: WebGLRenderer): void {
  const gl = this.gl

  if (gl.isContextLost() && gl.getExtension('WEBGL_lose_context')) {
    gl.getExtension('WEBGL_lose_context')!.restoreContext()
  }

  const maxTextures = gl.getParameter(gl.MAX_TEXTURE_IMAGE_UNITS) as number

  this._activeShader = null
  this._activeVao = null

  this.boundTextures = new Array(maxTextures)
  this.emptyTextures = new Array(maxTextures)

  this.textureManager = new TextureManager(this)
  this.textureGC = new TextureGarbageCollector(this)

  this.state.resetToDefault()

  this.rootRenderTarget = new RenderTarget(gl, this.width, this.height, null, this.resolution, true)
  this.rootRenderTarget.clearColor = this._backgroundColorRgba

  this.bindRenderTarget(this.rootRenderTarget)

  // 用空纹理填充各槽位
  const emptyGLTexture = GLTexture.fromData(gl, null, 1, 1)

  const tempObj = { _glTextures: {} } as unknown as BaseTextureType

  ;(tempObj._glTextures as Record<number, unknown>)[this.CONTEXT_UID] = {}

  for (let i = 0; i < maxTextures; i++) {
    const empty = new BaseTexture()

    empty._glTextures[this.CONTEXT_UID] = emptyGLTexture

    this.boundTextures[i] = tempObj
    this.emptyTextures[i] = empty
    this.bindTexture(null, i)
  }

  // 裸 GL 状态已变更，同步 cc 缓存
  syncCcStateCache()

  this.emit('context', gl)

  this.resize(this.screen.width, this.screen.height)
}

WebGLRenderer.prototype.render = function (
  this: WebGLRenderer,
  displayObject: DisplayObjectType,
  renderTexture?: RenderTextureType,
  clear?: boolean,
  transform?: MatrixType,
  skipUpdateTransform?: boolean,
): void {
  this.renderingToScreen = !renderTexture

  this.emit('prerender')

  if (!this.gl || this.gl.isContextLost()) {
    return
  }

  this._nextTextureLocation = 0

  if (!renderTexture) {
    this._lastObjectRendered = displayObject
  }

  if (!skipUpdateTransform) {
    const cacheParent = displayObject.parent

    displayObject.parent = this._tempDisplayObjectParent
    displayObject.updateTransform()
    displayObject.parent = cacheParent
  }

  this.bindRenderTexture(renderTexture, transform)

  this.currentRenderer.start()

  if (clear !== undefined ? clear : this.clearBeforeRender) {
    this._activeRenderTarget.clear()
  }

  displayObject.renderWebGL(this)

  this.currentRenderer.flush()

  this.textureGC.update()

  this.emit('postrender')
}

WebGLRenderer.prototype.setObjectRenderer = function (this: WebGLRenderer, objectRenderer: ObjectRendererType): void {
  if (this.currentRenderer === objectRenderer) {
    return
  }

  this.currentRenderer.stop()
  this.currentRenderer = objectRenderer
  this.currentRenderer.start()
}

WebGLRenderer.prototype.flush = function (this: WebGLRenderer): void {
  this.setObjectRenderer(this.emptyRenderer)
}

WebGLRenderer.prototype.resize = function (this: WebGLRenderer, screenWidth: number, screenHeight: number): void {
  SystemRenderer.prototype.resize.call(this, screenWidth, screenHeight)

  this.rootRenderTarget.resize(screenWidth, screenHeight)

  if (this._activeRenderTarget === this.rootRenderTarget) {
    this.rootRenderTarget.activate()

    if (this._activeShader) {
      this._activeShader.uniforms.projectionMatrix = this.rootRenderTarget.projectionMatrix.toArray(true)
    }
  }
}

WebGLRenderer.prototype.setBlendMode = function (this: WebGLRenderer, blendMode: number): void {
  this.state.setBlendMode(blendMode)
}

WebGLRenderer.prototype.clear = function (this: WebGLRenderer, clearColor?: number[]): void {
  this._activeRenderTarget.clear(clearColor)
}

WebGLRenderer.prototype.setTransform = function (this: WebGLRenderer, matrix: MatrixType): void {
  this._activeRenderTarget.transform = matrix
}

WebGLRenderer.prototype.clearRenderTexture = function (this: WebGLRenderer, renderTexture: RenderTextureType, clearColor?: number[]): WebGLRenderer {
  const baseTexture = renderTexture.baseTexture
  const renderTarget = baseTexture._glRenderTargets![this.CONTEXT_UID] as RenderTargetType | undefined

  if (renderTarget) {
    renderTarget.clear(clearColor)
  }

  return this
}

WebGLRenderer.prototype.bindRenderTexture = function (this: WebGLRenderer, renderTexture?: RenderTextureType, transform?: MatrixType): WebGLRenderer {
  let renderTarget: RenderTargetType

  if (renderTexture) {
    const baseTexture = renderTexture.baseTexture

    if (!baseTexture._glRenderTargets![this.CONTEXT_UID]) {
      this.textureManager.updateTexture(baseTexture, 0)
    }

    this.unbindTexture(baseTexture)

    renderTarget = baseTexture._glRenderTargets![this.CONTEXT_UID] as RenderTargetType
    renderTarget.setFrame(renderTexture.frame)
  } else {
    renderTarget = this.rootRenderTarget
  }

  renderTarget.transform = transform || null
  this.bindRenderTarget(renderTarget)

  return this
}

WebGLRenderer.prototype.bindRenderTarget = function (this: WebGLRenderer, renderTarget: RenderTargetType): WebGLRenderer {
  if (renderTarget !== this._activeRenderTarget) {
    this._activeRenderTarget = renderTarget
    renderTarget.activate()

    if (this._activeShader) {
      this._activeShader.uniforms.projectionMatrix = renderTarget.projectionMatrix.toArray(true)
    }

    this.stencilManager.setMaskStack(renderTarget.stencilMaskStack)
  }

  return this
}

WebGLRenderer.prototype.bindShader = function (this: WebGLRenderer, shader: ShaderType, autoProject?: boolean): WebGLRenderer {
  if (this._activeShader !== shader) {
    this._activeShader = shader
    shader.bind()

    if (autoProject !== false) {
      shader.uniforms.projectionMatrix = this._activeRenderTarget.projectionMatrix.toArray(true)
    }
  }

  return this
}

WebGLRenderer.prototype.bindTexture = function (
  this: WebGLRenderer,
  texture?: BaseTextureType | TextureType | null,
  location?: number,
  forceLocation?: boolean,
): number {
  texture = texture || this.emptyTextures[location || 0]
  texture = (((texture as TextureType).baseTexture || texture) as BaseTextureType)
  texture.touched = this.textureGC.count

  if (!forceLocation) {
    // 扫描已绑定槽位
    for (let i = 0; i < this.boundTextures.length; i++) {
      if (this.boundTextures[i] === texture) {
        return i
      }
    }

    if (location === undefined) {
      this._nextTextureLocation++
      this._nextTextureLocation %= this.boundTextures.length
      location = this.boundTextures.length - this._nextTextureLocation - 1
    }
  } else {
    location = location || 0
  }

  const gl = this.gl
  const glTexture = texture._glTextures[this.CONTEXT_UID]

  if (!glTexture) {
    this.textureManager.updateTexture(texture, location)
  } else {
    this.boundTextures[location] = texture
    gl.activeTexture(gl.TEXTURE0 + location)
    gl.bindTexture(gl.TEXTURE_2D, glTexture.texture)
  }

  return location
}

WebGLRenderer.prototype.unbindTexture = function (this: WebGLRenderer, texture: BaseTextureType): WebGLRenderer {
  const gl = this.gl

  texture = ((texture as unknown as { baseTexture?: BaseTextureType }).baseTexture || texture) as BaseTextureType

  for (let i = 0; i < this.boundTextures.length; i++) {
    if (this.boundTextures[i] === texture) {
      this.boundTextures[i] = this.emptyTextures[i]

      gl.activeTexture(gl.TEXTURE0 + i)
      gl.bindTexture(gl.TEXTURE_2D, this.emptyTextures[i]._glTextures[this.CONTEXT_UID].texture)
    }
  }

  return this
}

WebGLRenderer.prototype.createVao = function (this: WebGLRenderer): VertexArrayObjectType {
  return new VertexArrayObject(this.gl, this.state.attribState)
}

WebGLRenderer.prototype.bindVao = function (this: WebGLRenderer, vao: VertexArrayObjectType | null): WebGLRenderer {
  if (this._activeVao === vao) {
    return this
  }

  if (vao) {
    vao.bind()
  } else if (this._activeVao) {
    this._activeVao.unbind()
  }

  this._activeVao = vao

  return this
}

WebGLRenderer.prototype.reset = function (this: WebGLRenderer): WebGLRenderer {
  this.setObjectRenderer(this.emptyRenderer)

  this._activeShader = null
  this._activeRenderTarget = this.rootRenderTarget

  this.rootRenderTarget.activate()

  this.state.resetToDefault()

  syncCcStateCache()

  return this
}

WebGLRenderer.prototype.handleContextLost = function (_event: Event): void {
  _event.preventDefault()
}

WebGLRenderer.prototype.handleContextRestored = function (this: WebGLRenderer): void {
  this.textureManager.removeAll()
  this._initContext()
}

WebGLRenderer.prototype.destroy = function (this: WebGLRenderer, removeView?: boolean): void {
  this.destroyPlugins()

  this.view.removeEventListener('webglcontextlost', this.handleContextLost)
  this.view.removeEventListener('webglcontextrestored', this.handleContextRestored)

  this.textureManager.destroy()

  SystemRenderer.prototype.destroy.call(this, removeView)

  this.maskManager.destroy()
  this.stencilManager.destroy()
  this.filterManager.destroy()

  this.maskManager = null as unknown as MaskManagerType
  this.filterManager = null as unknown as FilterManagerType
  this.textureManager = null as unknown as TextureManagerType
  this.currentRenderer = null as unknown as ObjectRendererType

  this.handleContextLost = null as unknown as (event: Event) => void
  this.handleContextRestored = null as unknown as () => void

  this._contextOptions = null as unknown as WebGLContextAttributes
  this.gl.useProgram(null)

  if (this.gl.getExtension('WEBGL_lose_context')) {
    this.gl.getExtension('WEBGL_lose_context')!.loseContext()
  }

  this.gl = null as unknown as WebGLRenderingContext
}

// 插件混入（保留库 registerPlugin 依赖）
pluginTarget(WebGLRenderer as never)