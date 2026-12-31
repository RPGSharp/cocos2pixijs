/**
 * PIXI.Container —— 容器（对照 pixi.js 8968-9550 行）
 *
 * 关键语义：
 * - addChild/removeChild 触发 'added'/'removed' 事件并重置 child.transform._parentID；
 * - renderWebGL：有 _mask/_filters 时走 renderAdvancedWebGL（flush + filterManager/maskManager）；
 * - renderCanvas：不处理 filters（与原版一致），mask 走 canvas maskManager；
 * - containerUpdateTransform / displayObjectUpdateTransform 原型别名（保留库依赖）。
 */
import { removeItems } from '../utils'
import { DisplayObject } from './DisplayObject'
import type { DisplayObject as DisplayObjectType } from './DisplayObject'
import type { CanvasRendererLike, WebGLRendererLike } from '../renderers/RendererLike'

/** 销毁选项 */
export interface DestroyOptions {
  children?: boolean
  texture?: boolean
  baseTexture?: boolean
}

/** Container 实例形状 */
export interface Container extends DisplayObjectType {
  children: DisplayObjectType[]
  _width?: number
  _height?: number
  width: number
  height: number

  onChildrenChange(index?: number): void
  addChild(...children: DisplayObjectType[]): DisplayObjectType
  addChildAt(child: DisplayObjectType, index: number): DisplayObjectType
  swapChildren(child: DisplayObjectType, child2: DisplayObjectType): void
  getChildIndex(child: DisplayObjectType): number
  setChildIndex(child: DisplayObjectType, index: number): void
  getChildAt(index: number): DisplayObjectType
  removeChild(...children: DisplayObjectType[]): DisplayObjectType
  removeChildAt(index: number): DisplayObjectType
  removeChildren(beginIndex?: number, endIndex?: number): DisplayObjectType[]
  containerUpdateTransform(): void
  calculateBounds(): void
  _calculateBounds(): void
  renderAdvancedWebGL(renderer: WebGLRendererLike): void
  _renderWebGL(renderer: WebGLRendererLike): void
  _renderCanvas(renderer: CanvasRendererLike): void
  destroy(options?: DestroyOptions | boolean): void
}

export interface ContainerConstructor {
  new (): Container
  (): void
  prototype: Container
}

export const Container = function (this: Container) {
  DisplayObject.call(this)

  this.children = []
} as ContainerConstructor

Container.prototype = Object.create(DisplayObject.prototype)
Container.prototype.constructor = Container

Container.prototype.onChildrenChange = function (this: Container, _index?: number): void {
  // 子类覆写
}

Container.prototype.addChild = function (this: Container, ...children: DisplayObjectType[]): DisplayObjectType {
  const argumentsLength = children.length

  // 多个参数时逐个添加
  if (argumentsLength > 1) {
    for (let i = 0; i < argumentsLength; i++) {
      this.addChild(children[i])
    }
  } else {
    const child = children[0]

    // PIXI 对象只能存在于一处：先从旧父移除
    if (child.parent) {
      child.parent.removeChild(child)
    }

    child.parent = this
    // 确保子变换重算
    child.transform._parentID = -1

    this.children.push(child)

    // 确保包围盒重算
    this._boundsID++

    this.onChildrenChange(this.children.length - 1)
    child.emit('added', this)
  }

  return children[0]
}

Container.prototype.addChildAt = function (this: Container, child: DisplayObjectType, index: number): DisplayObjectType {
  if (index < 0 || index > this.children.length) {
    throw new Error(child + 'addChildAt: The index ' + index + ' supplied is out of bounds ' + this.children.length)
  }

  if (child.parent) {
    child.parent.removeChild(child)
  }

  child.parent = this
  child.transform._parentID = -1

  this.children.splice(index, 0, child)

  this._boundsID++

  this.onChildrenChange(index)
  child.emit('added', this)

  return child
}

Container.prototype.swapChildren = function (this: Container, child: DisplayObjectType, child2: DisplayObjectType): void {
  if (child === child2) {
    return
  }

  const index1 = this.getChildIndex(child)
  const index2 = this.getChildIndex(child2)

  this.children[index1] = child2
  this.children[index2] = child
  this.onChildrenChange(index1 < index2 ? index1 : index2)
}

Container.prototype.getChildIndex = function (this: Container, child: DisplayObjectType): number {
  const index = this.children.indexOf(child)

  if (index === -1) {
    throw new Error('The supplied DisplayObject must be a child of the caller')
  }

  return index
}

Container.prototype.setChildIndex = function (this: Container, child: DisplayObjectType, index: number): void {
  if (index < 0 || index >= this.children.length) {
    throw new Error('The supplied index is out of bounds')
  }

  const currentIndex = this.getChildIndex(child)

  removeItems(this.children, currentIndex, 1)
  this.children.splice(index, 0, child)

  this.onChildrenChange(index)
}

Container.prototype.getChildAt = function (this: Container, index: number): DisplayObjectType {
  if (index < 0 || index >= this.children.length) {
    throw new Error('getChildAt: Index (' + index + ') does not exist.')
  }

  return this.children[index]
}

Container.prototype.removeChild = function (this: Container, ...children: DisplayObjectType[]): DisplayObjectType {
  const argumentsLength = children.length

  if (argumentsLength > 1) {
    for (let i = 0; i < argumentsLength; i++) {
      this.removeChild(children[i])
    }
  } else {
    const child = children[0]
    const index = this.children.indexOf(child)

    if (index === -1) return null as unknown as DisplayObjectType

    child.parent = null
    child.transform._parentID = -1
    removeItems(this.children, index, 1)

    this._boundsID++

    this.onChildrenChange(index)
    child.emit('removed', this)
  }

  return children[0]
}

Container.prototype.removeChildAt = function (this: Container, index: number): DisplayObjectType {
  const child = this.getChildAt(index)

  child.parent = null
  child.transform._parentID = -1
  removeItems(this.children, index, 1)

  this._boundsID++

  this.onChildrenChange(index)
  child.emit('removed', this)

  return child
}

Container.prototype.removeChildren = function (this: Container, beginIndex = 0, endIndex?: number): DisplayObjectType[] {
  const begin = beginIndex
  const end = typeof endIndex === 'number' ? endIndex : this.children.length
  const range = end - begin

  if (range > 0 && range <= end) {
    const removed = this.children.splice(begin, range)

    for (let i = 0; i < removed.length; ++i) {
      removed[i].parent = null
      if (removed[i].transform) {
        removed[i].transform._parentID = -1
      }
    }

    this._boundsID++

    this.onChildrenChange(beginIndex)

    for (let i = 0; i < removed.length; ++i) {
      removed[i].emit('removed', this)
    }

    return removed
  } else if (range === 0 && this.children.length === 0) {
    return []
  }

  throw new RangeError('removeChildren: numeric values are outside the acceptable range.')
}

Container.prototype.updateTransform = function (this: Container): void {
  this._boundsID++

  this.transform.updateTransform(this.parent!.transform)

  this.worldAlpha = this.alpha * this.parent!.worldAlpha

  for (let i = 0, j = this.children.length; i < j; ++i) {
    const child = this.children[i]

    if (child.visible) {
      child.updateTransform()
    }
  }
}

Container.prototype.calculateBounds = function (this: Container): void {
  this._bounds.clear()

  this._calculateBounds()

  for (let i = 0; i < this.children.length; i++) {
    const child = this.children[i]

    if (!child.visible || !child.renderable) {
      continue
    }

    child.calculateBounds()

    // 遮罩/滤镜区域裁剪
    if (child._mask) {
      child._mask.calculateBounds()
      this._bounds.addBoundsMask(child._bounds, child._mask._bounds)
    } else if (child.filterArea) {
      this._bounds.addBoundsArea(child._bounds, child.filterArea)
    } else {
      this._bounds.addBounds(child._bounds)
    }
  }

  this._lastBoundsID = this._boundsID
}

Container.prototype._calculateBounds = function (this: Container): void {
  // 子类覆写
}

Container.prototype.renderWebGL = function (this: Container, renderer: WebGLRendererLike): void {
  // 不可见/全透明/不可渲染时跳过
  if (!this.visible || this.worldAlpha <= 0 || !this.renderable) {
    return
  }

  // 有遮罩或滤镜时走高级渲染
  if (this._mask || this._filters) {
    this.renderAdvancedWebGL(renderer)
  } else {
    this._renderWebGL(renderer)

    for (let i = 0, j = this.children.length; i < j; ++i) {
      this.children[i].renderWebGL(renderer)
    }
  }
}

Container.prototype.renderAdvancedWebGL = function (this: Container, renderer: WebGLRendererLike): void {
  renderer.flush()

  const filters = this._filters
  const mask = this._mask

  // 先推滤镜，确保遮罩的 stencil 正确
  if (filters) {
    if (!this._enabledFilters) {
      this._enabledFilters = []
    }

    this._enabledFilters.length = 0

    for (let i = 0; i < filters.length; i++) {
      if (filters[i].enabled) {
        this._enabledFilters.push(filters[i])
      }
    }

    if (this._enabledFilters.length) {
      renderer.filterManager.pushFilter(this, this._enabledFilters)
    }
  }

  if (mask) {
    renderer.maskManager.pushMask(this, this._mask)
  }

  this._renderWebGL(renderer)

  for (let i = 0, j = this.children.length; i < j; ++i) {
    this.children[i].renderWebGL(renderer)
  }

  renderer.flush()

  if (mask) {
    renderer.maskManager.popMask(this, this._mask)
  }

  if (filters && this._enabledFilters && this._enabledFilters.length) {
    renderer.filterManager.popFilter()
  }
}

Container.prototype._renderWebGL = function (this: Container, _renderer: WebGLRendererLike): void {
  // 子类覆写：自身内容绘制
}

Container.prototype._renderCanvas = function (this: Container, _renderer: CanvasRendererLike): void {
  // 子类覆写：自身内容绘制
}

Container.prototype.renderCanvas = function (this: Container, renderer: CanvasRendererLike): void {
  if (!this.visible || this.worldAlpha <= 0 || !this.renderable) {
    return
  }

  // 注意：canvas 路径不处理 filters（与原版一致）
  if (this._mask) {
    renderer.maskManager.pushMask(this._mask)
  }

  this._renderCanvas(renderer)
  for (let i = 0, j = this.children.length; i < j; ++i) {
    this.children[i].renderCanvas(renderer)
  }

  if (this._mask) {
    renderer.maskManager.popMask(renderer)
  }
}

Container.prototype.destroy = function (this: Container, options?: DestroyOptions | boolean): void {
  DisplayObject.prototype.destroy.call(this)

  const destroyChildren = typeof options === 'boolean' ? options : options && options.children

  const oldChildren = this.removeChildren(0, this.children.length)

  if (destroyChildren) {
    for (let i = 0; i < oldChildren.length; ++i) {
      // 子对象可能为 Sprite/Graphics 等接受销毁选项的子类
      ;(oldChildren[i] as unknown as { destroy(options?: DestroyOptions | boolean): void }).destroy(options)
    }
  }
}

// ---- 访问器 ----

Object.defineProperty(Container.prototype, 'width', {
  enumerable: true,
  configurable: true,
  get(this: Container): number {
    return this.scale.x * this.getLocalBounds().width
  },
  set(this: Container, value: number) {
    const width = this.getLocalBounds().width

    if (width !== 0) {
      this.scale.x = value / width
    } else {
      this.scale.x = 1
    }

    this._width = value
  },
})

Object.defineProperty(Container.prototype, 'height', {
  enumerable: true,
  configurable: true,
  get(this: Container): number {
    return this.scale.y * this.getLocalBounds().height
  },
  set(this: Container, value: number) {
    const height = this.getLocalBounds().height

    if (height !== 0) {
      this.scale.y = value / height
    } else {
      this.scale.y = 1
    }

    this._height = value
  },
})

// 原型别名（原版一致；pixi-tilemap CompositeRectTileLayer 依赖 displayObjectUpdateTransform）
Container.prototype.containerUpdateTransform = Container.prototype.updateTransform