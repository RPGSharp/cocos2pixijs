/**
 * PIXI.Ellipse —— 椭圆（对照 pixi.js 15000-15097 行）
 * 注意：width/height 为半宽/半高；原版 getBounds 返回 (x-w, y-h, w, h)。
 */
import { SHAPES } from '../const'
import { Rectangle } from './Rectangle'
import type { Rectangle as RectangleType } from './Rectangle'

export interface Ellipse {
  x: number
  y: number
  width: number
  height: number
  type: number
  clone(): Ellipse
  contains(x: number, y: number): boolean
  getBounds(): RectangleType
}

export interface EllipseConstructor {
  new (x?: number, y?: number, width?: number, height?: number): Ellipse
  (x?: number, y?: number, width?: number, height?: number): void
  prototype: Ellipse
}

export const Ellipse = function (this: Ellipse, x = 0, y = 0, width = 0, height = 0) {
  this.x = x
  this.y = y
  this.width = width
  this.height = height
  this.type = SHAPES.ELIP
} as EllipseConstructor

Ellipse.prototype.clone = function (this: Ellipse): Ellipse {
  return new Ellipse(this.x, this.y, this.width, this.height)
}

Ellipse.prototype.contains = function (this: Ellipse, x: number, y: number): boolean {
  if (this.width <= 0 || this.height <= 0) {
    return false
  }

  // 归一化到中心 (0,0) 的椭圆
  let normx = (x - this.x) / this.width
  let normy = (y - this.y) / this.height

  normx *= normx
  normy *= normy

  return normx + normy <= 1
}

Ellipse.prototype.getBounds = function (this: Ellipse): RectangleType {
  return new Rectangle(this.x - this.width, this.y - this.height, this.width, this.height)
}