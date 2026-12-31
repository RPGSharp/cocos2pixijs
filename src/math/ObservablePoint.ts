/**
 * PIXI.ObservablePoint —— 变更时触发回调的点（对照 pixi.js 14586-14682 行）
 *
 * TransformStatic 的 position/scale/pivot/skew 均为 ObservablePoint，
 * 通过回调递增 _localID 实现变换缓存。
 */

/** ObservablePoint 实例形状 */
export interface ObservablePoint {
  _x: number
  _y: number
  cb: (this: unknown) => void
  scope: unknown
  x: number
  y: number
  set(x?: number, y?: number): void
  copy(point: { x: number; y: number }): void
}

/** 构造器：可 new 可 .call */
export interface ObservablePointConstructor {
  new (cb: (this: unknown) => void, scope: unknown, x?: number, y?: number): ObservablePoint
  (cb: (this: unknown) => void, scope: unknown, x?: number, y?: number): void
  prototype: ObservablePoint
}

export const ObservablePoint = function (
  this: ObservablePoint,
  cb: (this: unknown) => void,
  scope: unknown,
  x = 0,
  y = 0,
) {
  this._x = x
  this._y = y
  this.cb = cb
  this.scope = scope
} as ObservablePointConstructor

ObservablePoint.prototype.set = function (this: ObservablePoint, x?: number, y?: number): void {
  const _x = x || 0
  const _y = y || (y !== 0 ? _x : 0)

  if (this._x !== _x || this._y !== _y) {
    this._x = _x
    this._y = _y
    this.cb.call(this.scope)
  }
}

ObservablePoint.prototype.copy = function (this: ObservablePoint, point: { x: number; y: number }): void {
  if (this._x !== point.x || this._y !== point.y) {
    this._x = point.x
    this._y = point.y
    this.cb.call(this.scope)
  }
}

Object.defineProperty(ObservablePoint.prototype, 'x', {
  enumerable: true,
  configurable: true,
  get(this: ObservablePoint): number {
    return this._x
  },
  set(this: ObservablePoint, value: number) {
    if (this._x !== value) {
      this._x = value
      this.cb.call(this.scope)
    }
  },
})

Object.defineProperty(ObservablePoint.prototype, 'y', {
  enumerable: true,
  configurable: true,
  get(this: ObservablePoint): number {
    return this._y
  },
  set(this: ObservablePoint, value: number) {
    if (this._y !== value) {
      this._y = value
      this.cb.call(this.scope)
    }
  },
})