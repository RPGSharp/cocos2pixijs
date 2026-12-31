/**
 * PIXI.Rectangle —— 矩形（对照 pixi.js 15250-15491 行）
 *
 * MV 的 Bitmap/Window 大量直接读写 x/y/width/height；
 * WindowLayer 遮罩依赖 fit/pad；EMPTY 为静态 getter（每次新实例）。
 */
import { SHAPES } from '../const'

/** Rectangle 实例形状 */
export interface Rectangle {
  x: number
  y: number
  width: number
  height: number
  type: number
  readonly left: number
  readonly right: number
  readonly top: number
  readonly bottom: number
  clone(): Rectangle
  copy(rectangle: Rectangle): Rectangle
  contains(x: number, y: number): boolean
  pad(paddingX?: number, paddingY?: number): void
  fit(rectangle: Rectangle): void
  enlarge(rectangle: Rectangle): void
}

/** 构造器：可 new 可 .call */
export interface RectangleConstructor {
  new (x?: number, y?: number, width?: number, height?: number): Rectangle
  (x?: number, y?: number, width?: number, height?: number): void
  prototype: Rectangle
  readonly EMPTY: Rectangle
}

export const Rectangle = function (this: Rectangle, x = 0, y = 0, width = 0, height = 0) {
  this.x = Number(x)
  this.y = Number(y)
  this.width = Number(width)
  this.height = Number(height)
  this.type = SHAPES.RECT
} as RectangleConstructor

Rectangle.prototype.clone = function (this: Rectangle): Rectangle {
  return new Rectangle(this.x, this.y, this.width, this.height)
}

Rectangle.prototype.copy = function (this: Rectangle, rectangle: Rectangle): Rectangle {
  this.x = rectangle.x
  this.y = rectangle.y
  this.width = rectangle.width
  this.height = rectangle.height

  return this
}

Rectangle.prototype.contains = function (this: Rectangle, x: number, y: number): boolean {
  if (this.width <= 0 || this.height <= 0) {
    return false
  }

  if (x >= this.x && x < this.x + this.width) {
    if (y >= this.y && y < this.y + this.height) {
      return true
    }
  }

  return false
}

Rectangle.prototype.pad = function (this: Rectangle, paddingX?: number, paddingY?: number): void {
  paddingX = paddingX || 0
  paddingY = paddingY || (paddingY !== 0 ? paddingX : 0)

  this.x -= paddingX
  this.y -= paddingY

  this.width += paddingX * 2
  this.height += paddingY * 2
}

Rectangle.prototype.fit = function (this: Rectangle, rectangle: Rectangle): void {
  if (this.x < rectangle.x) {
    this.width += this.x
    if (this.width < 0) {
      this.width = 0
    }

    this.x = rectangle.x
  }

  if (this.y < rectangle.y) {
    this.height += this.y
    if (this.height < 0) {
      this.height = 0
    }
    this.y = rectangle.y
  }

  if (this.x + this.width > rectangle.x + rectangle.width) {
    this.width = rectangle.width - this.x
    if (this.width < 0) {
      this.width = 0
    }
  }

  if (this.y + this.height > rectangle.y + rectangle.height) {
    this.height = rectangle.height - this.y
    if (this.height < 0) {
      this.height = 0
    }
  }
}

Rectangle.prototype.enlarge = function (this: Rectangle, rectangle: Rectangle): void {
  const x1 = Math.min(this.x, rectangle.x)
  const x2 = Math.max(this.x + this.width, rectangle.x + rectangle.width)
  const y1 = Math.min(this.y, rectangle.y)
  const y2 = Math.max(this.y + this.height, rectangle.y + rectangle.height)

  this.x = x1
  this.width = x2 - x1
  this.y = y1
  this.height = y2 - y1
}

Object.defineProperty(Rectangle.prototype, 'left', {
  enumerable: true,
  configurable: true,
  get(this: Rectangle): number {
    return this.x
  },
})

Object.defineProperty(Rectangle.prototype, 'right', {
  enumerable: true,
  configurable: true,
  get(this: Rectangle): number {
    return this.x + this.width
  },
})

Object.defineProperty(Rectangle.prototype, 'top', {
  enumerable: true,
  configurable: true,
  get(this: Rectangle): number {
    return this.y
  },
})

Object.defineProperty(Rectangle.prototype, 'bottom', {
  enumerable: true,
  configurable: true,
  get(this: Rectangle): number {
    return this.y + this.height
  },
})

Object.defineProperty(Rectangle, 'EMPTY', {
  enumerable: true,
  configurable: true,
  get(): Rectangle {
    return new Rectangle(0, 0, 0, 0)
  },
})