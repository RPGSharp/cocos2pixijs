/**
 * 契约测试：验证 MV/保留库的继承与原型捕获模式在兼容层上可用。
 *
 * 这些模式是硬约束：
 * - MV：`PIXI.X.call(this)` + `Object.create(PIXI.X.prototype)` + 加载时捕获原型方法；
 * - 保留库：`__extends` + `_super.call(this)`。
 * 所有基类必须是普通函数（非 ES6 class）。
 */
import { describe, expect, test } from 'bun:test'
import { Bounds } from '../../src/display/Bounds'
import { TransformStatic } from '../../src/display/TransformStatic'
import { Rectangle } from '../../src/geometry/Rectangle'
import { Matrix, ObservablePoint, Point } from '../../src/math'
import { EventEmitter } from '../../src/utils/EventEmitter'

/** 模拟 MV 的继承方式 */
function mvExtend<P extends object, C extends object>(
  Parent: { prototype: P; (...args: never[]): void },
  init: (this: C, ...args: never[]) => void,
): { new (...args: never[]): C; prototype: C } {
  function Child(this: C, ...args: never[]) {
    Parent.apply(this, args)
    init.apply(this, args)
  }
  Child.prototype = Object.create(Parent.prototype)
  Child.prototype.constructor = Child

  return Child as unknown as { new (...args: never[]): C; prototype: C }
}

describe('ES5 构造函数契约', () => {
  const classes = { Point, ObservablePoint, Matrix, Rectangle, Bounds, TransformStatic, EventEmitter }

  test('全部基类为普通函数（非 ES6 class）', () => {
    for (const [name, Ctor] of Object.entries(classes)) {
      expect(typeof Ctor, name).toBe('function')
      expect(Function.prototype.toString.call(Ctor).startsWith('class'), name).toBe(false)
    }
  })

  test('Point：MV 式 .call 继承 + 原型捕获', () => {
    // 加载时捕获原型方法（MV rpg_core.js 模式）
    const capturedSet = Point.prototype.set

    const MVPoint = mvExtend(Point, function (this: Point) {
      // MV initialize 模式
    })

    const p = new MVPoint()

    Point.call(p, 3, 4)
    expect(p.x).toBe(3)
    expect(p instanceof Point).toBe(true)

    capturedSet.call(p, 5, 6)
    expect(p.x).toBe(5)
  })

  test('ObservablePoint：.call 继承', () => {
    let changed = 0
    const scope = {}
    const obj = Object.create(ObservablePoint.prototype) as ObservablePoint

    ObservablePoint.call(obj, () => changed++, scope, 1, 2)
    expect(obj._x).toBe(1)
    obj.set(3, 4)
    expect(changed).toBe(1)
  })

  test('Matrix：.call 继承 + IDENTITY 静态 getter', () => {
    const obj = Object.create(Matrix.prototype) as Matrix

    Matrix.call(obj, 1, 2, 3, 4, 5, 6)
    expect(obj.a).toBe(1)
    expect(obj.tx).toBe(5)
    expect(Matrix.IDENTITY.a).toBe(1)
  })

  test('Rectangle：.call 继承（MV Rectangle 模式）', () => {
    const MVRect = mvExtend(Rectangle, function (this: Rectangle) {
      // 子类扩展
    })

    const r = new MVRect()

    Rectangle.call(r, 1, 2, 3, 4)
    expect(r.width).toBe(3)
    expect(r instanceof Rectangle).toBe(true)
    expect(r.contains(2, 3)).toBe(true)
  })

  test('TransformStatic：.call 继承（MV 内部字段可达）', () => {
    const obj = Object.create(TransformStatic.prototype) as TransformStatic

    TransformStatic.call(obj)
    expect(obj._localID).toBe(0)
    expect(obj._parentID).toBe(0)
    obj.position.set(1, 1)
    expect(obj._localID).toBe(1)
  })

  test('Bounds/EventEmitter：.call 继承', () => {
    const b = Object.create(Bounds.prototype) as Bounds

    Bounds.call(b)
    expect(b.minX).toBe(Infinity)

    const ee = Object.create(EventEmitter.prototype) as EventEmitter

    EventEmitter.call(ee)
    let ok = false

    ee.on('x', () => {
      ok = true
    })
    ee.emit('x')
    expect(ok).toBe(true)
  })

  test('保留库 __extends 模式（_super.call + Object.create）', () => {
    // 模拟 pixi-tilemap CompositeRectTileLayer extends PIXI.Container 的构造链
    function Base(this: { children: unknown[] }) {
      this.children = []
    }
    Base.prototype.displayObjectUpdateTransform = function () {}

    function Derived(this: { children: unknown[]; z: number }) {
      Base.call(this)
      this.z = 0
    }
    Derived.prototype = Object.create(Base.prototype)
    Derived.prototype.constructor = Derived

    const d = new (Derived as unknown as { new (): { children: unknown[]; z: number } })()

    expect(d.children).toEqual([])
    expect(typeof (d as unknown as { displayObjectUpdateTransform: () => void }).displayObjectUpdateTransform).toBe('function')
  })
})