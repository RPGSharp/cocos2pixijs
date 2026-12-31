/**
 * PIXI.RoundedRectangle —— 圆角矩形（对照 pixi.js 15511-15624 行）
 */
import { SHAPES } from '../const'

export interface RoundedRectangle {
  x: number
  y: number
  width: number
  height: number
  radius: number
  type: number
  clone(): RoundedRectangle
  contains(x: number, y: number): boolean
}

export interface RoundedRectangleConstructor {
  new (x?: number, y?: number, width?: number, height?: number, radius?: number): RoundedRectangle
  (x?: number, y?: number, width?: number, height?: number, radius?: number): void
  prototype: RoundedRectangle
}

export const RoundedRectangle = function (
  this: RoundedRectangle,
  x = 0,
  y = 0,
  width = 0,
  height = 0,
  radius = 20,
) {
  this.x = x
  this.y = y
  this.width = width
  this.height = height
  this.radius = radius
  this.type = SHAPES.RREC
} as RoundedRectangleConstructor

RoundedRectangle.prototype.clone = function (this: RoundedRectangle): RoundedRectangle {
  return new RoundedRectangle(this.x, this.y, this.width, this.height, this.radius)
}

RoundedRectangle.prototype.contains = function (this: RoundedRectangle, x: number, y: number): boolean {
  if (this.width <= 0 || this.height <= 0) {
    return false
  }
  if (x >= this.x && x <= this.x + this.width) {
    if (y >= this.y && y <= this.y + this.height) {
      if (
        (y >= this.y + this.radius && y <= this.y + this.height - this.radius) ||
        (x >= this.x + this.radius && x <= this.x + this.width - this.radius)
      ) {
        return true
      }
      let dx = x - (this.x + this.radius)
      let dy = y - (this.y + this.radius)
      const radius2 = this.radius * this.radius

      if (dx * dx + dy * dy <= radius2) {
        return true
      }
      dx = x - (this.x + this.width - this.radius)
      if (dx * dx + dy * dy <= radius2) {
        return true
      }
      dy = y - (this.y + this.height - this.radius)
      if (dx * dx + dy * dy <= radius2) {
        return true
      }
      dx = x - (this.x + this.radius)
      if (dx * dx + dy * dy <= radius2) {
        return true
      }
    }
  }

  return false
}