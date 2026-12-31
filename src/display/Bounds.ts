/**
 * PIXI.Bounds —— AABB 包围盒构建器（对照 pixi.js 8608-8930 行）
 *
 * 可变对象，非形状；clear() 递增 updateID 供缓存失效判断。
 */
import { Rectangle } from '../geometry/Rectangle'
import type { Rectangle as RectangleType } from '../geometry/Rectangle'
import type { Matrix as MatrixType } from '../math/Matrix'

/** 提供 worldTransform 的变换结构（避免循环依赖） */
export interface TransformLike {
  worldTransform: MatrixType
}

export interface Bounds {
  minX: number
  minY: number
  maxX: number
  maxY: number
  rect: RectangleType | null
  updateID: number
  isEmpty(): boolean
  clear(): void
  getRectangle(rect?: RectangleType): RectangleType
  addPoint(point: { x: number; y: number }): void
  addQuad(vertices: Float32Array): void
  addFrame(transform: TransformLike, x0: number, y0: number, x1: number, y1: number): void
  addVertices(transform: TransformLike, vertices: Float32Array, beginOffset: number, endOffset: number): void
  addBounds(bounds: Bounds): void
  addBoundsMask(bounds: Bounds, mask: Bounds): void
  addBoundsArea(bounds: Bounds, area: RectangleType): void
}

export interface BoundsConstructor {
  new (): Bounds
  (): void
  prototype: Bounds
}

export const Bounds = function (this: Bounds) {
  this.minX = Infinity
  this.minY = Infinity
  this.maxX = -Infinity
  this.maxY = -Infinity
  this.rect = null
  // 原版由外部初始化 updateID；此处置 0 保证 clear() 独立可用（语义等价）
  this.updateID = 0
} as BoundsConstructor

Bounds.prototype.isEmpty = function (this: Bounds): boolean {
  return this.minX > this.maxX || this.minY > this.maxY
}

Bounds.prototype.clear = function (this: Bounds): void {
  this.updateID++

  this.minX = Infinity
  this.minY = Infinity
  this.maxX = -Infinity
  this.maxY = -Infinity
}

Bounds.prototype.getRectangle = function (this: Bounds, rect?: RectangleType): RectangleType {
  if (this.minX > this.maxX || this.minY > this.maxY) {
    return Rectangle.EMPTY
  }

  rect = rect || new Rectangle(0, 0, 1, 1)

  rect.x = this.minX
  rect.y = this.minY
  rect.width = this.maxX - this.minX
  rect.height = this.maxY - this.minY

  return rect
}

Bounds.prototype.addPoint = function (this: Bounds, point: { x: number; y: number }): void {
  this.minX = Math.min(this.minX, point.x)
  this.maxX = Math.max(this.maxX, point.x)
  this.minY = Math.min(this.minY, point.y)
  this.maxY = Math.max(this.maxY, point.y)
}

Bounds.prototype.addQuad = function (this: Bounds, vertices: Float32Array): void {
  let minX = this.minX
  let minY = this.minY
  let maxX = this.maxX
  let maxY = this.maxY

  let x = vertices[0]
  let y = vertices[1]

  minX = x < minX ? x : minX
  minY = y < minY ? y : minY
  maxX = x > maxX ? x : maxX
  maxY = y > maxY ? y : maxY

  x = vertices[2]
  y = vertices[3]
  minX = x < minX ? x : minX
  minY = y < minY ? y : minY
  maxX = x > maxX ? x : maxX
  maxY = y > maxY ? y : maxY

  x = vertices[4]
  y = vertices[5]
  minX = x < minX ? x : minX
  minY = y < minY ? y : minY
  maxX = x > maxX ? x : maxX
  maxY = y > maxY ? y : maxY

  x = vertices[6]
  y = vertices[7]
  minX = x < minX ? x : minX
  minY = y < minY ? y : minY
  maxX = x > maxX ? x : maxX
  maxY = y > maxY ? y : maxY

  this.minX = minX
  this.minY = minY
  this.maxX = maxX
  this.maxY = maxY
}

Bounds.prototype.addFrame = function (
  this: Bounds,
  transform: TransformLike,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
): void {
  const matrix = transform.worldTransform
  const a = matrix.a
  const b = matrix.b
  const c = matrix.c
  const d = matrix.d
  const tx = matrix.tx
  const ty = matrix.ty

  let minX = this.minX
  let minY = this.minY
  let maxX = this.maxX
  let maxY = this.maxY

  let x = a * x0 + c * y0 + tx
  let y = b * x0 + d * y0 + ty

  minX = x < minX ? x : minX
  minY = y < minY ? y : minY
  maxX = x > maxX ? x : maxX
  maxY = y > maxY ? y : maxY

  x = a * x1 + c * y0 + tx
  y = b * x1 + d * y0 + ty
  minX = x < minX ? x : minX
  minY = y < minY ? y : minY
  maxX = x > maxX ? x : maxX
  maxY = y > maxY ? y : maxY

  x = a * x0 + c * y1 + tx
  y = b * x0 + d * y1 + ty
  minX = x < minX ? x : minX
  minY = y < minY ? y : minY
  maxX = x > maxX ? x : maxX
  maxY = y > maxY ? y : maxY

  x = a * x1 + c * y1 + tx
  y = b * x1 + d * y1 + ty
  minX = x < minX ? x : minX
  minY = y < minY ? y : minY
  maxX = x > maxX ? x : maxX
  maxY = y > maxY ? y : maxY

  this.minX = minX
  this.minY = minY
  this.maxX = maxX
  this.maxY = maxY
}

Bounds.prototype.addVertices = function (
  this: Bounds,
  transform: TransformLike,
  vertices: Float32Array,
  beginOffset: number,
  endOffset: number,
): void {
  const matrix = transform.worldTransform
  const a = matrix.a
  const b = matrix.b
  const c = matrix.c
  const d = matrix.d
  const tx = matrix.tx
  const ty = matrix.ty

  let minX = this.minX
  let minY = this.minY
  let maxX = this.maxX
  let maxY = this.maxY

  for (let i = beginOffset; i < endOffset; i += 2) {
    const rawX = vertices[i]
    const rawY = vertices[i + 1]
    const x = a * rawX + c * rawY + tx
    const y = d * rawY + b * rawX + ty

    minX = x < minX ? x : minX
    minY = y < minY ? y : minY
    maxX = x > maxX ? x : maxX
    maxY = y > maxY ? y : maxY
  }

  this.minX = minX
  this.minY = minY
  this.maxX = maxX
  this.maxY = maxY
}

Bounds.prototype.addBounds = function (this: Bounds, bounds: Bounds): void {
  const minX = this.minX
  const minY = this.minY
  const maxX = this.maxX
  const maxY = this.maxY

  this.minX = bounds.minX < minX ? bounds.minX : minX
  this.minY = bounds.minY < minY ? bounds.minY : minY
  this.maxX = bounds.maxX > maxX ? bounds.maxX : maxX
  this.maxY = bounds.maxY > maxY ? bounds.maxY : maxY
}

Bounds.prototype.addBoundsMask = function (this: Bounds, bounds: Bounds, mask: Bounds): void {
  const _minX = bounds.minX > mask.minX ? bounds.minX : mask.minX
  const _minY = bounds.minY > mask.minY ? bounds.minY : mask.minY
  const _maxX = bounds.maxX < mask.maxX ? bounds.maxX : mask.maxX
  const _maxY = bounds.maxY < mask.maxY ? bounds.maxY : mask.maxY

  if (_minX <= _maxX && _minY <= _maxY) {
    const minX = this.minX
    const minY = this.minY
    const maxX = this.maxX
    const maxY = this.maxY

    this.minX = _minX < minX ? _minX : minX
    this.minY = _minY < minY ? _minY : minY
    this.maxX = _maxX > maxX ? _maxX : maxX
    this.maxY = _maxY > maxY ? _maxY : maxY
  }
}

Bounds.prototype.addBoundsArea = function (this: Bounds, bounds: Bounds, area: RectangleType): void {
  const _minX = bounds.minX > area.x ? bounds.minX : area.x
  const _minY = bounds.minY > area.y ? bounds.minY : area.y
  const _maxX = bounds.maxX < area.x + area.width ? bounds.maxX : area.x + area.width
  const _maxY = bounds.maxY < area.y + area.height ? bounds.maxY : area.y + area.height

  if (_minX <= _maxX && _minY <= _maxY) {
    const minX = this.minX
    const minY = this.minY
    const maxX = this.maxX
    const maxY = this.maxY

    this.minX = _minX < minX ? _minX : minX
    this.minY = _minY < minY ? _minY : minY
    this.maxX = _maxX > maxX ? _maxX : maxX
    this.maxY = _maxY > maxY ? _maxY : maxY
  }
}