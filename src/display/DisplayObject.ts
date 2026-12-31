/**
 * PIXI.DisplayObject —— 显示对象基类（对照 pixi.js 9601-10242 行）
 *
 * 继承 EventEmitter；MV 以 `.call(this)` + `Object.create(prototype)` 子类化，
 * 并在加载时捕获原型方法，故必须 ES5 构造函数风格。
 *
 * 关键语义：
 * - transform 按 settings.TRANSFORM_MODE 选择 TransformStatic/Transform；
 * - filters getter/setter 均拷贝数组（MV 依赖 _filters 内部字段）；
 * - mask setter 切换遮罩对象的 renderable；
 * - displayObjectUpdateTransform 是 updateTransform 的原型别名。
 */
import { TRANSFORM_MODE } from '../const'
import { Rectangle } from '../geometry/Rectangle'
import type { Rectangle as RectangleType } from '../geometry/Rectangle'
import type { Matrix as MatrixType, ObservablePoint as ObservablePointType, Point as PointType } from '../math'
import { settings } from '../settings'
import { EventEmitter } from '../utils/EventEmitter'
import type { EventEmitter as EventEmitterType } from '../utils/EventEmitter'
import { Bounds } from './Bounds'
import type { Bounds as BoundsType } from './Bounds'
import { Transform } from './Transform'
import type { Transform as TransformType } from './Transform'
import { TransformStatic } from './TransformStatic'
import type { TransformStatic as TransformStaticType } from './TransformStatic'
import type { Container as ContainerType } from './Container'
import type { CanvasRendererLike, WebGLRendererLike } from '../renderers/RendererLike'

/** 滤镜最小结构（完整 Filter 在 M6/M9 实现） */
export interface FilterLike {
  enabled: boolean
}

/** DisplayObject 实例形状 */
export interface DisplayObject extends EventEmitterType {
  tempDisplayObjectParent: DisplayObject | null
  transform: TransformStaticType | TransformType
  alpha: number
  visible: boolean
  renderable: boolean
  parent: ContainerType | null
  worldAlpha: number
  filterArea: RectangleType | null
  _filters: FilterLike[] | null
  _enabledFilters: FilterLike[] | null
  _bounds: BoundsType
  _boundsID: number
  _lastBoundsID: number
  _boundsRect: RectangleType | null
  _localBoundsRect: RectangleType | null
  _mask: DisplayObject | null
  _destroyed: boolean
  interactive?: boolean
  interactiveChildren?: boolean

  readonly _tempDisplayObjectParent: DisplayObject
  x: number
  y: number
  readonly worldTransform: MatrixType
  readonly localTransform: MatrixType
  position: PointType | ObservablePointType
  scale: PointType | ObservablePointType
  pivot: PointType | ObservablePointType
  skew: PointType | ObservablePointType
  rotation: number
  readonly worldVisible: boolean
  mask: DisplayObject | null
  filters: FilterLike[] | null

  updateTransform(): void
  displayObjectUpdateTransform(): void
  _recursivePostUpdateTransform(): void
  getBounds(skipUpdate?: boolean, rect?: RectangleType): RectangleType
  getLocalBounds(rect?: RectangleType): RectangleType
  toGlobal(position: PointType, point?: PointType, skipUpdate?: boolean): PointType
  toLocal(position: PointType, from?: DisplayObject, point?: PointType, skipUpdate?: boolean): PointType
  renderWebGL(renderer: WebGLRendererLike): void
  renderCanvas(renderer: CanvasRendererLike): void
  setParent(container: ContainerType): ContainerType
  setTransform(
    x?: number,
    y?: number,
    scaleX?: number,
    scaleY?: number,
    rotation?: number,
    skewX?: number,
    skewY?: number,
    pivotX?: number,
    pivotY?: number,
  ): this
  calculateBounds(): void
  destroy(): void
}

export interface DisplayObjectConstructor {
  new (): DisplayObject
  (): void
  prototype: DisplayObject
}

export const DisplayObject = function (this: DisplayObject) {
  EventEmitter.call(this)

  const TransformClass = settings.TRANSFORM_MODE === TRANSFORM_MODE.STATIC ? TransformStatic : Transform

  this.tempDisplayObjectParent = null

  this.transform = new TransformClass()
  this.alpha = 1
  this.visible = true
  this.renderable = true
  this.parent = null
  this.worldAlpha = 1
  this.filterArea = null

  this._filters = null
  this._enabledFilters = null

  this._bounds = new Bounds()
  this._boundsID = 0
  this._lastBoundsID = -1
  this._boundsRect = null
  this._localBoundsRect = null

  this._mask = null
  this._destroyed = false
} as DisplayObjectConstructor

DisplayObject.prototype = Object.create(EventEmitter.prototype)
DisplayObject.prototype.constructor = DisplayObject

DisplayObject.prototype.updateTransform = function (this: DisplayObject): void {
  this.transform.updateTransform(this.parent!.transform)
  // 累乘 alpha
  this.worldAlpha = this.alpha * this.parent!.worldAlpha

  this._bounds.updateID++
}

DisplayObject.prototype._recursivePostUpdateTransform = function (this: DisplayObject): void {
  if (this.parent) {
    this.parent._recursivePostUpdateTransform()
    this.transform.updateTransform(this.parent.transform)
  } else {
    this.transform.updateTransform(this._tempDisplayObjectParent.transform)
  }
}

DisplayObject.prototype.getBounds = function (this: DisplayObject, skipUpdate?: boolean, rect?: RectangleType): RectangleType {
  if (!skipUpdate) {
    if (!this.parent) {
      this.parent = this._tempDisplayObjectParent as unknown as ContainerType
      this.updateTransform()
      this.parent = null
    } else {
      this._recursivePostUpdateTransform()
      this.updateTransform()
    }
  }

  if (this._boundsID !== this._lastBoundsID) {
    this.calculateBounds()
  }

  if (!rect) {
    if (!this._boundsRect) {
      this._boundsRect = new Rectangle()
    }

    rect = this._boundsRect
  }

  return this._bounds.getRectangle(rect)
}

DisplayObject.prototype.getLocalBounds = function (this: DisplayObject, rect?: RectangleType): RectangleType {
  const transformRef = this.transform
  const parentRef = this.parent

  this.parent = null
  this.transform = this._tempDisplayObjectParent.transform

  if (!rect) {
    if (!this._localBoundsRect) {
      this._localBoundsRect = new Rectangle()
    }

    rect = this._localBoundsRect
  }

  const bounds = this.getBounds(false, rect)

  this.parent = parentRef
  this.transform = transformRef

  return bounds
}

DisplayObject.prototype.toGlobal = function (
  this: DisplayObject,
  position: PointType,
  point?: PointType,
  skipUpdate = false,
): PointType {
  if (!skipUpdate) {
    this._recursivePostUpdateTransform()

    // 根对象临时挂到 _tempDisplayObjectParent 下
    if (!this.parent) {
      this.parent = this._tempDisplayObjectParent as unknown as ContainerType
      this.displayObjectUpdateTransform()
      this.parent = null
    } else {
      this.displayObjectUpdateTransform()
    }
  }

  return this.worldTransform.apply(position, point)
}

DisplayObject.prototype.toLocal = function (
  this: DisplayObject,
  position: PointType,
  from?: DisplayObject,
  point?: PointType,
  skipUpdate?: boolean,
): PointType {
  if (from) {
    position = from.toGlobal(position, point, skipUpdate)
  }

  if (!skipUpdate) {
    this._recursivePostUpdateTransform()

    if (!this.parent) {
      this.parent = this._tempDisplayObjectParent as unknown as ContainerType
      this.displayObjectUpdateTransform()
      this.parent = null
    } else {
      this.displayObjectUpdateTransform()
    }
  }

  return this.worldTransform.applyInverse(position, point)
}

DisplayObject.prototype.renderWebGL = function (this: DisplayObject, _renderer: WebGLRendererLike): void {
  // 子类覆写
}

DisplayObject.prototype.renderCanvas = function (this: DisplayObject, _renderer: CanvasRendererLike): void {
  // 子类覆写
}

DisplayObject.prototype.setParent = function (this: DisplayObject, container: ContainerType): ContainerType {
  if (!container || !container.addChild) {
    throw new Error('setParent: Argument must be a Container')
  }

  container.addChild(this)

  return container
}

DisplayObject.prototype.setTransform = function (
  this: DisplayObject,
  x = 0,
  y = 0,
  scaleX = 1,
  scaleY = 1,
  rotation = 0,
  skewX = 0,
  skewY = 0,
  pivotX = 0,
  pivotY = 0,
): DisplayObject {
  this.position.x = x
  this.position.y = y
  this.scale.x = !scaleX ? 1 : scaleX
  this.scale.y = !scaleY ? 1 : scaleY
  this.rotation = rotation
  this.skew.x = skewX
  this.skew.y = skewY
  this.pivot.x = pivotX
  this.pivot.y = pivotY

  return this
}

DisplayObject.prototype.calculateBounds = function (this: DisplayObject): void {
  // 子类覆写（Container 实现）
}

DisplayObject.prototype.destroy = function (this: DisplayObject): void {
  this.removeAllListeners()
  if (this.parent) {
    this.parent.removeChild(this)
  }
  this.transform = null as unknown as TransformStaticType

  this.parent = null

  this._bounds = null as unknown as BoundsType
  ;(this as unknown as { _currentBounds: unknown })._currentBounds = null
  this._mask = null

  this.filterArea = null

  this.interactive = false
  this.interactiveChildren = false

  this._destroyed = true
}

// ---- 访问器 ----

Object.defineProperty(DisplayObject.prototype, '_tempDisplayObjectParent', {
  enumerable: true,
  configurable: true,
  get(this: DisplayObject): DisplayObject {
    if (this.tempDisplayObjectParent === null) {
      this.tempDisplayObjectParent = new DisplayObject()
    }

    return this.tempDisplayObjectParent
  },
})

Object.defineProperty(DisplayObject.prototype, 'x', {
  enumerable: true,
  configurable: true,
  get(this: DisplayObject): number {
    return this.position.x
  },
  set(this: DisplayObject, value: number) {
    this.transform.position.x = value
  },
})

Object.defineProperty(DisplayObject.prototype, 'y', {
  enumerable: true,
  configurable: true,
  get(this: DisplayObject): number {
    return this.position.y
  },
  set(this: DisplayObject, value: number) {
    this.transform.position.y = value
  },
})

Object.defineProperty(DisplayObject.prototype, 'worldTransform', {
  enumerable: true,
  configurable: true,
  get(this: DisplayObject): MatrixType {
    return this.transform.worldTransform
  },
})

Object.defineProperty(DisplayObject.prototype, 'localTransform', {
  enumerable: true,
  configurable: true,
  get(this: DisplayObject): MatrixType {
    return this.transform.localTransform
  },
})

Object.defineProperty(DisplayObject.prototype, 'position', {
  enumerable: true,
  configurable: true,
  get(this: DisplayObject): PointType | ObservablePointType {
    return this.transform.position
  },
  set(this: DisplayObject, value: PointType) {
    this.transform.position.copy(value)
  },
})

Object.defineProperty(DisplayObject.prototype, 'scale', {
  enumerable: true,
  configurable: true,
  get(this: DisplayObject): PointType | ObservablePointType {
    return this.transform.scale
  },
  set(this: DisplayObject, value: PointType) {
    this.transform.scale.copy(value)
  },
})

Object.defineProperty(DisplayObject.prototype, 'pivot', {
  enumerable: true,
  configurable: true,
  get(this: DisplayObject): PointType | ObservablePointType {
    return this.transform.pivot
  },
  set(this: DisplayObject, value: PointType) {
    this.transform.pivot.copy(value)
  },
})

Object.defineProperty(DisplayObject.prototype, 'skew', {
  enumerable: true,
  configurable: true,
  get(this: DisplayObject): PointType | ObservablePointType {
    return this.transform.skew
  },
  set(this: DisplayObject, value: PointType) {
    this.transform.skew.copy(value)
  },
})

Object.defineProperty(DisplayObject.prototype, 'rotation', {
  enumerable: true,
  configurable: true,
  get(this: DisplayObject): number {
    return this.transform.rotation
  },
  set(this: DisplayObject, value: number) {
    this.transform.rotation = value
  },
})

Object.defineProperty(DisplayObject.prototype, 'worldVisible', {
  enumerable: true,
  configurable: true,
  get(this: DisplayObject): boolean {
    let item: DisplayObject | null = this

    do {
      if (!item.visible) {
        return false
      }

      item = item.parent
    } while (item)

    return true
  },
})

Object.defineProperty(DisplayObject.prototype, 'mask', {
  enumerable: true,
  configurable: true,
  get(this: DisplayObject): DisplayObject | null {
    return this._mask
  },
  set(this: DisplayObject, value: DisplayObject | null) {
    if (this._mask) {
      this._mask.renderable = true
    }

    this._mask = value

    if (this._mask) {
      this._mask.renderable = false
    }
  },
})

Object.defineProperty(DisplayObject.prototype, 'filters', {
  enumerable: true,
  configurable: true,
  get(this: DisplayObject): FilterLike[] | null {
    return this._filters && this._filters.slice()
  },
  set(this: DisplayObject, value: FilterLike[] | null) {
    this._filters = value && value.slice()
  },
})

// 原型别名（原版一致，避免 .call 开销；MV/保留库依赖）
DisplayObject.prototype.displayObjectUpdateTransform = DisplayObject.prototype.updateTransform