/**
 * PIXI.Polygon —— 多边形（对照 pixi.js 15120-15228 行）
 *
 * 构造参数可为：Point 数组、扁平数字数组、或展开的多个 Point/数字。
 */
import { SHAPES } from '../const'
import { Point } from '../math/Point'
import type { Point as PointType } from '../math/Point'

export interface Polygon {
  closed: boolean
  points: number[]
  type: number
  clone(): Polygon
  close(): void
  contains(x: number, y: number): boolean
}

export interface PolygonConstructor {
  new (...points: Array<PointType | number | number[] | PointType[]>): Polygon
  (...points: Array<PointType | number | number[] | PointType[]>): void
  prototype: Polygon
}

export const Polygon = function (this: Polygon, ...args: Array<PointType | number | number[] | PointType[]>) {
  let points: Array<PointType | number> = args as Array<PointType | number>

  if (Array.isArray(points[0])) {
    points = points[0] as number[]
  }

  // 若为 Point 数组，转为扁平数字数组
  if (points[0] instanceof Point) {
    const p: number[] = []

    for (let i = 0, il = points.length; i < il; i++) {
      const pt = points[i] as PointType

      p.push(pt.x, pt.y)
    }

    points = p
  }

  this.closed = true
  this.points = points as number[]
  this.type = SHAPES.POLY
} as PolygonConstructor

Polygon.prototype.clone = function (this: Polygon): Polygon {
  return new Polygon(this.points.slice())
}

Polygon.prototype.close = function (this: Polygon): void {
  const points = this.points

  // 首尾不重合时补上首点
  if (points[0] !== points[points.length - 2] || points[1] !== points[points.length - 1]) {
    points.push(points[0], points[1])
  }
}

Polygon.prototype.contains = function (this: Polygon, x: number, y: number): boolean {
  let inside = false

  // 射线法判断命中
  const length = this.points.length / 2

  for (let i = 0, j = length - 1; i < length; j = i++) {
    const xi = this.points[i * 2]
    const yi = this.points[i * 2 + 1]
    const xj = this.points[j * 2]
    const yj = this.points[j * 2 + 1]
    const intersect = yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi

    if (intersect) {
      inside = !inside
    }
  }

  return inside
}