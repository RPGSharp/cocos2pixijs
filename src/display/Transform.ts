/**
 * PIXI.Transform —— 动态变换（对照 pixi.js 10273-10421 行）
 *
 * position/scale/pivot 为普通 Point，skew 为 ObservablePoint；
 * 每次 updateTransform 都重算本地矩阵（无版本缓存）。
 */
import { ObservablePoint, Point } from '../math'
import type { ObservablePoint as ObservablePointType, Point as PointType } from '../math'
import { TransformBase } from './TransformBase'
import type { Matrix as MatrixType } from '../math/Matrix'

export interface Transform extends TransformBase {
  position: PointType
  scale: PointType
  skew: ObservablePointType
  pivot: PointType
  _rotation: number
  _cx: number
  _sx: number
  _cy: number
  _sy: number
  rotation: number
  updateSkew(): void
  setFromMatrix(matrix: MatrixType): void
}

export interface TransformConstructor {
  new (): Transform
  (): void
  prototype: Transform
}

export const Transform = function (this: Transform) {
  TransformBase.call(this)

  this.position = new Point(0, 0)
  this.scale = new Point(1, 1)
  this.skew = new ObservablePoint(this.updateSkew, this, 0, 0)
  this.pivot = new Point(0, 0)

  this._rotation = 0
  this._cx = 1 // cos(rotation + skewY)
  this._sx = 0 // sin(rotation + skewY)
  this._cy = 0 // cos(rotation + PI/2 - skewX)
  this._sy = 1 // sin(rotation + PI/2 - skewX)
} as TransformConstructor

Transform.prototype = Object.create(TransformBase.prototype)
Transform.prototype.constructor = Transform

Transform.prototype.updateSkew = function (this: Transform): void {
  this._cx = Math.cos(this._rotation + this.skew._y)
  this._sx = Math.sin(this._rotation + this.skew._y)
  this._cy = -Math.sin(this._rotation - this.skew._x) // cos，加 PI/2
  this._sy = Math.cos(this._rotation - this.skew._x) // sin，加 PI/2
}

Transform.prototype.updateLocalTransform = function (this: Transform): void {
  const lt = this.localTransform

  lt.a = this._cx * this.scale.x
  lt.b = this._sx * this.scale.x
  lt.c = this._cy * this.scale.y
  lt.d = this._sy * this.scale.y

  lt.tx = this.position.x - (this.pivot.x * lt.a + this.pivot.y * lt.c)
  lt.ty = this.position.y - (this.pivot.x * lt.b + this.pivot.y * lt.d)
}

Transform.prototype.updateTransform = function (this: Transform, parentTransform: TransformBase): void {
  const lt = this.localTransform

  lt.a = this._cx * this.scale.x
  lt.b = this._sx * this.scale.x
  lt.c = this._cy * this.scale.y
  lt.d = this._sy * this.scale.y

  lt.tx = this.position.x - (this.pivot.x * lt.a + this.pivot.y * lt.c)
  lt.ty = this.position.y - (this.pivot.x * lt.b + this.pivot.y * lt.d)

  // 父矩阵 × 本地矩阵
  const pt = parentTransform.worldTransform
  const wt = this.worldTransform

  wt.a = lt.a * pt.a + lt.b * pt.c
  wt.b = lt.a * pt.b + lt.b * pt.d
  wt.c = lt.c * pt.a + lt.d * pt.c
  wt.d = lt.c * pt.b + lt.d * pt.d
  wt.tx = lt.tx * pt.a + lt.ty * pt.c + pt.tx
  wt.ty = lt.tx * pt.b + lt.ty * pt.d + pt.ty

  this._worldID++
}

Transform.prototype.setFromMatrix = function (this: Transform, matrix: MatrixType): void {
  matrix.decompose(this)
}

Object.defineProperty(Transform.prototype, 'rotation', {
  enumerable: true,
  configurable: true,
  get(this: Transform): number {
    return this._rotation
  },
  set(this: Transform, value: number) {
    this._rotation = value
    this.updateSkew()
  },
})