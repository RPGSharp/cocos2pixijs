/**
 * PIXI.Circle —— 圆（对照 pixi.js 14886-14975 行）
 */
import { SHAPES } from '../const'
import { Rectangle } from './Rectangle'
import type { Rectangle as RectangleType } from './Rectangle'

export interface Circle {
  x: number
  y: number
  radius: number
  type: number
  clone(): Circle
  contains(x: number, y: number): boolean
  getBounds(): RectangleType
}

export interface CircleConstructor {
  new (x?: number, y?: number, radius?: number): Circle
  (x?: number, y?: number, radius?: number): void
  prototype: Circle
}

export const Circle = function (this: Circle, x = 0, y = 0, radius = 0) {
  this.x = x
  this.y = y
  this.radius = radius
  this.type = SHAPES.CIRC
} as CircleConstructor

Circle.prototype.clone = function (this: Circle): Circle {
  return new Circle(this.x, this.y, this.radius)
}

Circle.prototype.contains = function (this: Circle, x: number, y: number): boolean {
  if (this.radius <= 0) {
    return false
  }

  const r2 = this.radius * this.radius
  let dx = this.x - x
  let dy = this.y - y

  dx *= dx
  dy *= dy

  return dx + dy <= r2
}

Circle.prototype.getBounds = function (this: Circle): RectangleType {
  return new Rectangle(this.x - this.radius, this.y - this.radius, this.radius * 2, this.radius * 2)
}