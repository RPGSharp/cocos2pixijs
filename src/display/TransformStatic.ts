/**
 * PIXI.TransformStatic —— 带版本缓存的变换（对照 pixi.js 10540-10720 行）
 *
 * settings.TRANSFORM_MODE 默认 STATIC，DisplayObject 默认使用本类。
 * _localID/_currentLocalID/_parentID/_worldID 缓存语义必须与原版一致：
 * MV Sprite._refresh 等依赖 transform._parentID 等内部字段。
 */
import { ObservablePoint } from '../math'
import type { ObservablePoint as ObservablePointType } from '../math'
import { TransformBase } from './TransformBase'
import type { Matrix as MatrixType } from '../math/Matrix'

export interface TransformStatic extends TransformBase {
  position: ObservablePointType
  scale: ObservablePointType
  pivot: ObservablePointType
  skew: ObservablePointType
  _rotation: number
  _cx: number
  _sx: number
  _cy: number
  _sy: number
  _localID: number
  _currentLocalID: number
  rotation: number
  onChange(): void
  updateSkew(): void
  setFromMatrix(matrix: MatrixType): void
}

export interface TransformStaticConstructor {
  new (): TransformStatic
  (): void
  prototype: TransformStatic
}

export const TransformStatic = function (this: TransformStatic) {
  TransformBase.call(this)

  this.position = new ObservablePoint(this.onChange, this, 0, 0)
  this.scale = new ObservablePoint(this.onChange, this, 1, 1)
  this.pivot = new ObservablePoint(this.onChange, this, 0, 0)
  this.skew = new ObservablePoint(this.updateSkew, this, 0, 0)

  this._rotation = 0
  this._cx = 1
  this._sx = 0
  this._cy = 0
  this._sy = 1

  this._localID = 0
  this._currentLocalID = 0
} as TransformStaticConstructor

TransformStatic.prototype = Object.create(TransformBase.prototype)
TransformStatic.prototype.constructor = TransformStatic

TransformStatic.prototype.onChange = function (this: TransformStatic): void {
  this._localID++
}

TransformStatic.prototype.updateSkew = function (this: TransformStatic): void {
  this._cx = Math.cos(this._rotation + this.skew._y)
  this._sx = Math.sin(this._rotation + this.skew._y)
  this._cy = -Math.sin(this._rotation - this.skew._x)
  this._sy = Math.cos(this._rotation - this.skew._x)

  this._localID++
}

TransformStatic.prototype.updateLocalTransform = function (this: TransformStatic): void {
  const lt = this.localTransform

  if (this._localID !== this._currentLocalID) {
    lt.a = this._cx * this.scale._x
    lt.b = this._sx * this.scale._x
    lt.c = this._cy * this.scale._y
    lt.d = this._sy * this.scale._y

    lt.tx = this.position._x - (this.pivot._x * lt.a + this.pivot._y * lt.c)
    lt.ty = this.position._y - (this.pivot._x * lt.b + this.pivot._y * lt.d)
    this._currentLocalID = this._localID

    // 强制世界变换更新
    this._parentID = -1
  }
}

TransformStatic.prototype.updateTransform = function (this: TransformStatic, parentTransform: TransformBase): void {
  const lt = this.localTransform

  if (this._localID !== this._currentLocalID) {
    lt.a = this._cx * this.scale._x
    lt.b = this._sx * this.scale._x
    lt.c = this._cy * this.scale._y
    lt.d = this._sy * this.scale._y

    lt.tx = this.position._x - (this.pivot._x * lt.a + this.pivot._y * lt.c)
    lt.ty = this.position._y - (this.pivot._x * lt.b + this.pivot._y * lt.d)
    this._currentLocalID = this._localID

    this._parentID = -1
  }

  if (this._parentID !== parentTransform._worldID) {
    const pt = parentTransform.worldTransform
    const wt = this.worldTransform

    wt.a = lt.a * pt.a + lt.b * pt.c
    wt.b = lt.a * pt.b + lt.b * pt.d
    wt.c = lt.c * pt.a + lt.d * pt.c
    wt.d = lt.c * pt.b + lt.d * pt.d
    wt.tx = lt.tx * pt.a + lt.ty * pt.c + pt.tx
    wt.ty = lt.tx * pt.b + lt.ty * pt.d + pt.ty

    this._parentID = parentTransform._worldID
    this._worldID++
  }
}

TransformStatic.prototype.setFromMatrix = function (this: TransformStatic, matrix: MatrixType): void {
  matrix.decompose(this)
  this._localID++
}

Object.defineProperty(TransformStatic.prototype, 'rotation', {
  enumerable: true,
  configurable: true,
  get(this: TransformStatic): number {
    return this._rotation
  },
  set(this: TransformStatic, value: number) {
    this._rotation = value
    this.updateSkew()
  },
})