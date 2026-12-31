/**
 * PIXI.SystemRenderer —— 渲染器基类（对照 pixi.js 15701-15987 行）
 *
 * 支持旧式 (width, height, options) 构造（MV 使用）；
 * backgroundColor setter 同步 hex 字符串与 rgba 数组。
 */
import { RENDERER_TYPE } from '../const'
import { Container } from '../display/Container'
import type { Container as ContainerType } from '../display/Container'
import type { DisplayObject as DisplayObjectType } from '../display/DisplayObject'
import { Rectangle } from '../geometry/Rectangle'
import type { Rectangle as RectangleType } from '../geometry/Rectangle'
import { Matrix } from '../math/Matrix'
import { settings } from '../settings'
import { RenderTexture } from '../textures/RenderTexture'
import type { RenderTexture as RenderTextureType } from '../textures/RenderTexture'
import { hex2rgb, hex2string, sayHello } from '../utils'
import { EventEmitter } from '../utils/EventEmitter'
import type { EventEmitter as EventEmitterType } from '../utils/EventEmitter'

const tempMatrix = new Matrix()

/** 渲染选项 */
export interface RendererOptions {
  view?: HTMLCanvasElement | null
  width?: number
  height?: number
  resolution?: number
  transparent?: boolean
  autoResize?: boolean
  antialias?: boolean
  forceFXAA?: boolean
  backgroundColor?: number
  clearBeforeRender?: boolean
  preserveDrawingBuffer?: boolean
  roundPixels?: boolean
  legacy?: boolean
  forceCanvas?: boolean
  [key: string]: unknown
}

export interface SystemRenderer extends EventEmitterType {
  options: RendererOptions
  type: number
  screen: RectangleType
  view: HTMLCanvasElement
  resolution: number
  transparent: boolean
  autoResize: boolean
  blendModes: unknown[] | null
  preserveDrawingBuffer: boolean
  clearBeforeRender: boolean
  roundPixels: boolean
  _backgroundColor: number
  _backgroundColorRgba: number[]
  _backgroundColorString: string
  _tempDisplayObjectParent: ContainerType
  _lastObjectRendered: DisplayObjectType
  backgroundColor: number
  readonly width: number
  readonly height: number
  resize(screenWidth: number, screenHeight: number): void
  generateTexture(displayObject: DisplayObjectType, scaleMode?: number, resolution?: number): RenderTextureType
  render(displayObject: DisplayObjectType, renderTexture?: RenderTextureType, clear?: boolean, transform?: Matrix, skipUpdateTransform?: boolean): void
  destroy(removeView?: boolean): void
}

export interface SystemRendererConstructor {
  new (system: string, options?: RendererOptions | number, arg2?: number | RendererOptions, arg3?: RendererOptions | boolean): SystemRenderer
  (system: string, options?: RendererOptions | number, arg2?: number | RendererOptions, arg3?: RendererOptions | boolean): void
  prototype: SystemRenderer
}

export const SystemRenderer = function (
  this: SystemRenderer,
  system: string,
  options?: RendererOptions | number,
  arg2?: number | RendererOptions,
  arg3?: RendererOptions | boolean,
) {
  EventEmitter.call(this)

  sayHello(system)

  // 旧式 (system, width, height, options) 兼容
  if (typeof options === 'number') {
    options = Object.assign(
      {
        width: options,
        height: (arg2 as number) || settings.RENDER_OPTIONS.height,
      },
      arg3 as RendererOptions,
    )
  }

  options = Object.assign({}, settings.RENDER_OPTIONS, options) as RendererOptions

  this.options = options
  this.type = RENDERER_TYPE.UNKNOWN

  this.screen = new Rectangle(0, 0, options.width, options.height)

  this.view = options.view || document.createElement('canvas')

  this.resolution = options.resolution || settings.RESOLUTION

  this.transparent = !!options.transparent
  this.autoResize = options.autoResize || false

  this.blendModes = null

  this.preserveDrawingBuffer = !!options.preserveDrawingBuffer
  this.clearBeforeRender = options.clearBeforeRender !== undefined ? options.clearBeforeRender : true
  this.roundPixels = !!options.roundPixels

  this._backgroundColor = 0x000000
  this._backgroundColorRgba = [0, 0, 0, 0]
  this._backgroundColorString = '#000000'

  this.backgroundColor = options.backgroundColor || this._backgroundColor

  this._tempDisplayObjectParent = new Container()
  this._lastObjectRendered = this._tempDisplayObjectParent
} as SystemRendererConstructor

SystemRenderer.prototype = Object.create(EventEmitter.prototype)
SystemRenderer.prototype.constructor = SystemRenderer

SystemRenderer.prototype.resize = function (this: SystemRenderer, screenWidth: number, screenHeight: number): void {
  this.screen.width = screenWidth
  this.screen.height = screenHeight

  this.view.width = screenWidth * this.resolution
  this.view.height = screenHeight * this.resolution

  if (this.autoResize) {
    this.view.style.width = screenWidth + 'px'
    this.view.style.height = screenHeight + 'px'
  }
}

SystemRenderer.prototype.generateTexture = function (
  this: SystemRenderer,
  displayObject: DisplayObjectType,
  scaleMode?: number,
  resolution?: number,
): RenderTextureType {
  const bounds = displayObject.getLocalBounds()

  const renderTexture = RenderTexture.create(bounds.width | 0, bounds.height | 0, scaleMode, resolution)

  tempMatrix.tx = -bounds.x
  tempMatrix.ty = -bounds.y

  this.render(displayObject, renderTexture, false, tempMatrix, true)

  return renderTexture
}

SystemRenderer.prototype.render = function (this: SystemRenderer, _displayObject: DisplayObjectType): void {
  // 子类覆写
}

SystemRenderer.prototype.destroy = function (this: SystemRenderer, removeView?: boolean): void {
  if (removeView && this.view.parentNode) {
    this.view.parentNode.removeChild(this.view)
  }

  this.type = RENDERER_TYPE.UNKNOWN

  this.view = null as unknown as HTMLCanvasElement
  this.screen = null as unknown as RectangleType

  this.resolution = 0

  this.transparent = false
  this.autoResize = false

  this.blendModes = null

  this.options = null as unknown as RendererOptions

  this.preserveDrawingBuffer = false
  this.clearBeforeRender = false

  this.roundPixels = false

  this._backgroundColor = 0
  this._backgroundColorRgba = null as unknown as number[]
  this._backgroundColorString = null as unknown as string

  this._tempDisplayObjectParent = null as unknown as ContainerType
  this._lastObjectRendered = null as unknown as DisplayObjectType
}

Object.defineProperty(SystemRenderer.prototype, 'width', {
  enumerable: true,
  configurable: true,
  get(this: SystemRenderer): number {
    return this.view.width
  },
})

Object.defineProperty(SystemRenderer.prototype, 'height', {
  enumerable: true,
  configurable: true,
  get(this: SystemRenderer): number {
    return this.view.height
  },
})

Object.defineProperty(SystemRenderer.prototype, 'backgroundColor', {
  enumerable: true,
  configurable: true,
  get(this: SystemRenderer): number {
    return this._backgroundColor
  },
  set(this: SystemRenderer, value: number) {
    this._backgroundColor = value
    this._backgroundColorString = hex2string(value)
    hex2rgb(value, this._backgroundColorRgba)
  },
})