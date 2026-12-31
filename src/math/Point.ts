/**
 * PIXI.Point —— 二维坐标点（对照 pixi.js 14700-14773 行）
 *
 * 采用 ES5 构造函数风格：MV 以 `PIXI.Point.call(this, x, y)` 继承、
 * 以 `Object.create(PIXI.Point.prototype)` 子类化，ES6 class 无法 .call。
 */

/** Point 实例形状 */
export interface Point {
  x: number
  y: number
  /** 克隆（原版直接 new Point，不保留子类） */
  clone(): Point
  /** 从另一点拷贝 x/y */
  copy(p: Point): void
  /** 判等 */
  equals(p: Point): boolean
  /** 设置坐标；省略 y 时 x/y 同值（保留原版 `x||0` 语义） */
  set(x?: number, y?: number): void
}

/** Point 构造器：可 new 可 .call */
export interface PointConstructor {
  new (x?: number, y?: number): Point
  (x?: number, y?: number): void
  prototype: Point
}

export const Point = function (this: Point, x = 0, y = 0) {
  this.x = x
  this.y = y
} as PointConstructor

Point.prototype.clone = function (this: Point): Point {
  return new Point(this.x, this.y)
}

Point.prototype.copy = function (this: Point, p: Point): void {
  this.set(p.x, p.y)
}

Point.prototype.equals = function (this: Point, p: Point): boolean {
  return p.x === this.x && p.y === this.y
}

Point.prototype.set = function (this: Point, x?: number, y?: number): void {
  // 原版语义：x 为 falsy 时取 0；y 省略（undefined）时取 x，y===0 时取 0
  this.x = x || 0
  this.y = y || (y !== 0 ? this.x : 0)
}