/**
 * PIXI.CanvasRenderer —— Canvas 渲染器（对照 pixi.js 16037-16351 行）
 *
 * 关键语义：
 * - rootContext/context 可写（MV WindowLayer 运行时替换 context 到临时 canvas）；
 * - render(displayObject, renderTexture, clear, transform, skipUpdateTransform)：
 *   renderTexture 时创建/复用 _canvasRenderTarget 并切换 context/resolution；
 * - smoothProperty 探测（imageSmoothingEnabled 及厂商前缀）；
 * - pluginTarget 混入（保留库 registerPlugin('tilemap'/'picture') 依赖）。
 */
import { BLEND_MODES, RENDERER_TYPE, SCALE_MODES } from '../../const'
import type { DisplayObject as DisplayObjectType } from '../../display/DisplayObject'
import type { Matrix as MatrixType } from '../../math/Matrix'
import { settings } from '../../settings'
import type { BaseRenderTexture as BaseRenderTextureType } from '../../textures/BaseRenderTexture'
import type { RenderTexture as RenderTextureType } from '../../textures/RenderTexture'
import { mapCanvasBlendModesToPixi } from '../../utils/mapCanvasBlendModesToPixi'
import { pluginTarget } from '../../utils/pluginTarget'
import { ensureCocos2dInitialized } from '../../backend/cocos2d/init'
import { SystemRenderer } from '../SystemRenderer'
import type { SystemRenderer as SystemRendererType, RendererOptions } from '../SystemRenderer'
import { CanvasMaskManager } from './CanvasMaskManager'
import type { CanvasMaskManager as CanvasMaskManagerType } from './CanvasMaskManager'
import { CanvasRenderTarget } from './CanvasRenderTarget'

export interface CanvasRenderer extends SystemRendererType {
  rootContext: CanvasRenderingContext2D
  context: CanvasRenderingContext2D
  refresh: boolean
  maskManager: CanvasMaskManagerType
  smoothProperty: string
  _activeBlendMode: number | null
  renderingToScreen: boolean
  plugins: Record<string, { render(target: unknown): void; destroy?(): void }>
  initPlugins(): void
  destroyPlugins(): void
  render(displayObject: DisplayObjectType, renderTexture?: RenderTextureType | BaseRenderTextureType, clear?: boolean, transform?: MatrixType, skipUpdateTransform?: boolean): void
  clear(clearColor?: string): void
  setBlendMode(blendMode: number): void
  invalidateBlendMode(): void
  resize(screenWidth: number, screenHeight: number): void
  destroy(removeView?: boolean): void
}

export interface CanvasRendererConstructor {
  new (options?: RendererOptions | number, arg2?: number | RendererOptions, arg3?: RendererOptions): CanvasRenderer
  (options?: RendererOptions | number, arg2?: number | RendererOptions, arg3?: RendererOptions): void
  prototype: CanvasRenderer
  registerPlugin(pluginName: string, ctor: new (renderer: unknown) => { destroy?(): void }): void
  __plugins: Record<string, new (renderer: unknown) => { destroy?(): void }>
}

export const CanvasRenderer = function (
  this: CanvasRenderer,
  options?: RendererOptions | number,
  arg2?: number | RendererOptions,
  arg3?: RendererOptions,
) {
  SystemRenderer.call(this, 'Canvas', options, arg2, arg3)

  this.type = RENDERER_TYPE.CANVAS

  this.rootContext = this.view.getContext('2d', { alpha: this.transparent })!
  this.context = this.rootContext

  this.refresh = true

  this.maskManager = new CanvasMaskManager(this)

  this.smoothProperty = 'imageSmoothingEnabled'

  const ctx = this.rootContext as unknown as Record<string, unknown>

  if (!ctx.imageSmoothingEnabled) {
    if (ctx.webkitImageSmoothingEnabled) {
      this.smoothProperty = 'webkitImageSmoothingEnabled'
    } else if (ctx.mozImageSmoothingEnabled) {
      this.smoothProperty = 'mozImageSmoothingEnabled'
    } else if (ctx.oImageSmoothingEnabled) {
      this.smoothProperty = 'oImageSmoothingEnabled'
    } else if (ctx.msImageSmoothingEnabled) {
      this.smoothProperty = 'msImageSmoothingEnabled'
    }
  }

  this.initPlugins()

  this.blendModes = mapCanvasBlendModesToPixi()
  this._activeBlendMode = null

  this.renderingToScreen = false

  this.resize(this.options.width!, this.options.height!)

  // 初始化 cocos2d 后端（不启动主循环；已初始化为 WebGL 时跳过）
  ensureCocos2dInitialized(this.view)
} as CanvasRendererConstructor

CanvasRenderer.prototype = Object.create(SystemRenderer.prototype)
CanvasRenderer.prototype.constructor = CanvasRenderer

CanvasRenderer.prototype.render = function (
  this: CanvasRenderer,
  displayObject: DisplayObjectType,
  renderTexture?: RenderTextureType | BaseRenderTextureType,
  clear?: boolean,
  transform?: MatrixType,
  skipUpdateTransform?: boolean,
): void {
  if (!this.view) {
    return
  }

  this.renderingToScreen = !renderTexture

  this.emit('prerender')

  const rootResolution = this.resolution

  if (renderTexture) {
    const baseTexture = ((renderTexture as RenderTextureType).baseTexture || renderTexture) as BaseRenderTextureType

    if (!baseTexture._canvasRenderTarget) {
      baseTexture._canvasRenderTarget = new CanvasRenderTarget(baseTexture.width, baseTexture.height, baseTexture.resolution)
      baseTexture.source = (baseTexture._canvasRenderTarget as CanvasRenderTarget).canvas
      baseTexture.valid = true
    }

    this.context = (baseTexture._canvasRenderTarget as CanvasRenderTarget).context
    this.resolution = (baseTexture._canvasRenderTarget as CanvasRenderTarget).resolution
  } else {
    this.context = this.rootContext
  }

  const context = this.context

  if (!renderTexture) {
    this._lastObjectRendered = displayObject
  }

  if (!skipUpdateTransform) {
    // 更新场景图（临时父节点）
    const cacheParent = displayObject.parent
    const tempWt = this._tempDisplayObjectParent.transform.worldTransform

    if (transform) {
      transform.copy(tempWt)
      this._tempDisplayObjectParent.transform._worldID = -1
    } else {
      tempWt.identity()
    }

    displayObject.parent = this._tempDisplayObjectParent

    displayObject.updateTransform()
    displayObject.parent = cacheParent
  }

  context.setTransform(1, 0, 0, 1, 0, 0)
  context.globalAlpha = 1
  this._activeBlendMode = BLEND_MODES.NORMAL
  context.globalCompositeOperation = this.blendModes![BLEND_MODES.NORMAL] as GlobalCompositeOperation

  const nav = navigator as Navigator & { isCocoonJS?: boolean }

  if (nav.isCocoonJS && (this.view as unknown as { screencanvas?: boolean }).screencanvas) {
    context.fillStyle = 'black'
    ;(context as unknown as { clear(): void }).clear()
  }

  if (clear !== undefined ? clear : this.clearBeforeRender) {
    if (this.renderingToScreen) {
      if (this.transparent) {
        context.clearRect(0, 0, this.width, this.height)
      } else {
        context.fillStyle = this._backgroundColorString
        context.fillRect(0, 0, this.width, this.height)
      }
    }
  }

  const tempContext = this.context

  this.context = context
  displayObject.renderCanvas(this)
  this.context = tempContext

  this.resolution = rootResolution

  this.emit('postrender')
}

CanvasRenderer.prototype.clear = function (this: CanvasRenderer, clearColor?: string): void {
  const context = this.context

  clearColor = clearColor || this._backgroundColorString

  if (!this.transparent && clearColor) {
    context.fillStyle = clearColor
    context.fillRect(0, 0, this.width, this.height)
  } else {
    context.clearRect(0, 0, this.width, this.height)
  }
}

CanvasRenderer.prototype.setBlendMode = function (this: CanvasRenderer, blendMode: number): void {
  if (this._activeBlendMode === blendMode) {
    return
  }

  this._activeBlendMode = blendMode
  this.context.globalCompositeOperation = this.blendModes![blendMode] as GlobalCompositeOperation
}

CanvasRenderer.prototype.invalidateBlendMode = function (this: CanvasRenderer): void {
  this._activeBlendMode = (this.blendModes as string[]).indexOf(this.context.globalCompositeOperation)
}

CanvasRenderer.prototype.resize = function (this: CanvasRenderer, screenWidth: number, screenHeight: number): void {
  SystemRenderer.prototype.resize.call(this, screenWidth, screenHeight)

  // canvas 尺寸变化会重置平滑设置，重新应用
  if (this.smoothProperty) {
    ;(this.rootContext as unknown as Record<string, unknown>)[this.smoothProperty] = settings.SCALE_MODE === SCALE_MODES.LINEAR
  }
}

CanvasRenderer.prototype.destroy = function (this: CanvasRenderer, removeView?: boolean): void {
  this.destroyPlugins()

  SystemRenderer.prototype.destroy.call(this, removeView)

  this.context = null as unknown as CanvasRenderingContext2D

  this.refresh = true

  this.maskManager.destroy()
  this.maskManager = null as unknown as CanvasMaskManagerType

  this.smoothProperty = null as unknown as string
}

// 插件混入（保留库 registerPlugin 依赖）
pluginTarget(CanvasRenderer as never)