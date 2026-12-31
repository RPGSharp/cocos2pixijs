import { describe, expect, test } from 'bun:test'
import { Bounds as BoundsClass } from '../../src/display/Bounds'
import { Transform as TransformClass } from '../../src/display/Transform'
import { TransformBase as TransformBaseClass } from '../../src/display/TransformBase'
import { TransformStatic as TransformStaticClass } from '../../src/display/TransformStatic'
import { Matrix, Point } from '../../src/math'

describe('TransformBase', () => {
  test('IDENTITY 与 updateWorldTransform 别名', () => {
    expect(TransformBaseClass.IDENTITY.worldTransform.a).toBe(1)
    expect(TransformBaseClass.prototype.updateWorldTransform).toBe(TransformBaseClass.prototype.updateTransform)
  })

  test('updateTransform 拼接父矩阵', () => {
    const parent = new TransformBaseClass()

    parent.worldTransform.set(2, 0, 0, 2, 10, 20)

    const child = new TransformBaseClass()

    child.localTransform.set(1, 0, 0, 1, 5, 5)
    child.updateTransform(parent)

    expect(child.worldTransform.tx).toBe(20) // 5*2+10
    expect(child.worldTransform.ty).toBe(30) // 5*2+20
    expect(child._worldID).toBe(1)
  })
})

describe('TransformStatic（缓存语义）', () => {
  test('position 变更递增 _localID', () => {
    const t = new TransformStaticClass()
    const id = t._localID

    t.position.set(10, 20)
    expect(t._localID).toBe(id + 1)
  })

  test('rotation 变更触发 updateSkew', () => {
    const t = new TransformStaticClass()

    t.rotation = Math.PI / 2
    expect(t._cx).toBeCloseTo(0, 10)
    expect(t._sx).toBeCloseTo(1, 10)
  })

  test('updateTransform 缓存：父未变则不重算世界矩阵', () => {
    const parent = new TransformStaticClass()
    const t = new TransformStaticClass()

    t.position.set(5, 5)
    t.updateTransform(parent)
    const worldID = t._worldID

    expect(t.worldTransform.tx).toBe(5)

    // 再次更新（无变化）→ _worldID 不变
    t.updateTransform(parent)
    expect(t._worldID).toBe(worldID)

    // 父变化 → 重算
    parent.position.set(10, 0)
    parent.updateTransform(new TransformBaseClass())
    t.updateTransform(parent)
    expect(t.worldTransform.tx).toBe(15)
    expect(t._worldID).toBe(worldID + 1)
  })

  test('pivot 影响本地矩阵', () => {
    const t = new TransformStaticClass()

    t.position.set(100, 100)
    t.pivot.set(10, 20)
    t.updateLocalTransform()
    expect(t.localTransform.tx).toBe(90)
    expect(t.localTransform.ty).toBe(80)
    expect(t._parentID).toBe(-1) // 强制世界更新
  })
})

describe('Transform（动态）', () => {
  test('每次 updateTransform 重算', () => {
    const parent = new TransformBaseClass()
    const t = new TransformClass()

    t.position.set(1, 2)
    t.scale.set(2, 3)
    t.updateTransform(parent)
    expect(t.worldTransform.a).toBe(2)
    expect(t.worldTransform.d).toBe(3)
    expect(t.worldTransform.tx).toBe(1)

    t.updateTransform(parent)
    expect(t._worldID).toBe(2) // 无缓存，每次都递增
  })

  test('setFromMatrix 分解', () => {
    const t = new TransformClass()
    const m = new Matrix().setTransform(7, 8, 0, 0, 2, 2, 0.3, 0, 0)

    t.setFromMatrix(m)
    expect(t.position.x).toBe(7)
    expect(t.rotation).toBeCloseTo(0.3, 6)
    expect(t.scale.x).toBeCloseTo(2, 6)
  })
})

describe('Bounds', () => {
  test('clear 递增 updateID 并重置', () => {
    const b = new BoundsClass()

    expect(b.isEmpty()).toBe(true)
    b.addPoint(new Point(1, 2))
    expect(b.isEmpty()).toBe(false)

    const id = b.updateID

    b.clear()
    expect(b.updateID).toBe(id + 1)
    expect(b.minX).toBe(Infinity)
    expect(b.isEmpty()).toBe(true)
  })

  test('addFrame 变换四角', () => {
    const b = new BoundsClass()
    const transform = { worldTransform: new Matrix(2, 0, 0, 2, 10, 10) }

    b.addFrame(transform, 0, 0, 5, 5)
    expect(b.minX).toBe(10)
    expect(b.minY).toBe(10)
    expect(b.maxX).toBe(20)
    expect(b.maxY).toBe(20)
  })

  test('getRectangle 空时返回 EMPTY', () => {
    const b = new BoundsClass()
    const r = b.getRectangle()

    expect(r.width).toBe(0)
    expect(r.height).toBe(0)
  })

  test('addBounds/addBoundsMask/addBoundsArea', () => {
    const a = new BoundsClass()

    a.addPoint(new Point(0, 0))
    a.addPoint(new Point(10, 10))

    const b = new BoundsClass()

    b.addPoint(new Point(5, 5))
    b.addPoint(new Point(20, 20))

    const merged = new BoundsClass()

    merged.addBounds(a)
    merged.addBounds(b)
    expect(merged.maxX).toBe(20)

    const masked = new BoundsClass()

    masked.addBoundsMask(b, a)
    expect(masked.minX).toBe(5)
    expect(masked.maxX).toBe(10)
  })
})