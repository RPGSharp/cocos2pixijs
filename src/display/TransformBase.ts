/**
 * PIXI.TransformBase —— 变换基类（对照 pixi.js 10440-10510 行）
 *
 * worldTransform 可被 getLocalBounds 等临时替换；
 * updateWorldTransform 是 updateTransform 的原型别名；IDENTITY 为静态单例。
 */
import { Matrix } from '../math/Matrix'
import type { Matrix as MatrixType } from '../math/Matrix'

export interface TransformBase {
  worldTransform: MatrixType
  localTransform: MatrixType
  _worldID: number
  _parentID: number
  updateLocalTransform(): void
  updateTransform(parentTransform: TransformBase): void
  updateWorldTransform(parentTransform: TransformBase): void
}

export interface TransformBaseConstructor {
  new (): TransformBase
  (): void
  prototype: TransformBase
  IDENTITY: TransformBase
}

export const TransformBase = function (this: TransformBase) {
  this.worldTransform = new Matrix()
  this.localTransform = new Matrix()
  this._worldID = 0
  this._parentID = 0
} as TransformBaseConstructor

TransformBase.prototype.updateLocalTransform = function (this: TransformBase): void {
  // 基类无分解，空实现
}

TransformBase.prototype.updateTransform = function (this: TransformBase, parentTransform: TransformBase): void {
  const pt = parentTransform.worldTransform
  const wt = this.worldTransform
  const lt = this.localTransform

  // 父矩阵 × 本地矩阵
  wt.a = lt.a * pt.a + lt.b * pt.c
  wt.b = lt.a * pt.b + lt.b * pt.d
  wt.c = lt.c * pt.a + lt.d * pt.c
  wt.d = lt.c * pt.b + lt.d * pt.d
  wt.tx = lt.tx * pt.a + lt.ty * pt.c + pt.tx
  wt.ty = lt.tx * pt.b + lt.ty * pt.d + pt.ty

  this._worldID++
}

// 原型别名（原版一致）
TransformBase.prototype.updateWorldTransform = TransformBase.prototype.updateTransform

TransformBase.IDENTITY = new TransformBase()