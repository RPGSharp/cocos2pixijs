import { describe, expect, test } from 'bun:test'
import { GroupD8, Matrix, ObservablePoint, Point } from '../../src/math'

describe('Point', () => {
  test('构造与 set 的原版语义', () => {
    const p = new Point(3, 4)

    expect(p.x).toBe(3)
    expect(p.y).toBe(4)

    p.set(5)
    expect(p.x).toBe(5)
    expect(p.y).toBe(5) // 省略 y 时同值

    p.set(0, 0)
    expect(p.x).toBe(0)
    expect(p.y).toBe(0)

    p.set(undefined, 7)
    expect(p.x).toBe(0) // x||0
    expect(p.y).toBe(7)
  })

  test('clone/copy/equals', () => {
    const p = new Point(1, 2)
    const c = p.clone()

    expect(c).not.toBe(p)
    expect(c.equals(p)).toBe(true)

    const q = new Point()

    q.copy(p)
    expect(q.equals(p)).toBe(true)
  })

  test('.call 构造（MV 继承方式）', () => {
    const obj = {} as Point

    Point.call(obj, 8, 9)
    expect(obj.x).toBe(8)
    expect(obj.y).toBe(9)
  })
})

describe('ObservablePoint', () => {
  test('变更触发回调', () => {
    let count = 0
    const scope = {}
    const p = new ObservablePoint(function (this: unknown) {
      expect(this).toBe(scope)
      count++
    }, scope, 0, 0)

    p.set(1, 2)
    expect(count).toBe(1)
    p.set(1, 2) // 未变化不触发
    expect(count).toBe(1)
    p.x = 5
    expect(count).toBe(2)
    p.copy({ x: 5, y: 2 }) // 未变化
    expect(count).toBe(2)
    p.copy({ x: 6, y: 2 })
    expect(count).toBe(3)
  })
})

describe('Matrix', () => {
  test('toArray(true) 列主序且不翻 Y', () => {
    const m = new Matrix(2, 3, 4, 5, 6, 7)
    const arr = m.toArray(true)

    expect(Array.from(arr)).toEqual([2, 3, 0, 4, 5, 0, 6, 7, 1])

    const arr2 = m.toArray(false)

    expect(Array.from(arr2)).toEqual([2, 4, 6, 3, 5, 7, 0, 0, 1])
  })

  test('apply/applyInverse 往返', () => {
    const m = new Matrix(2, 0.5, -0.3, 1.5, 10, 20)
    const p = new Point(3, 4)
    const transformed = m.apply(p)
    const back = m.applyInverse(transformed)

    expect(back.x).toBeCloseTo(3, 10)
    expect(back.y).toBeCloseTo(4, 10)
  })

  test('copy 方向：从 this 拷贝到 target', () => {
    const src = new Matrix(1, 2, 3, 4, 5, 6)
    const dst = new Matrix()
    const ret = src.copy(dst)

    expect(ret).toBe(dst)
    expect(dst.a).toBe(1)
    expect(dst.tx).toBe(5)
    expect(src.a).toBe(1) // src 不变
  })

  test('IDENTITY/TEMP_MATRIX 每次返回新实例', () => {
    const a = Matrix.IDENTITY
    const b = Matrix.IDENTITY

    expect(a).not.toBe(b)
    expect(a.a).toBe(1)
    expect(a.tx).toBe(0)
    a.tx = 99
    expect(Matrix.IDENTITY.tx).toBe(0)
  })

  test('append/prepend/invert/identity', () => {
    const m = new Matrix()

    m.translate(10, 20).scale(2, 3)
    expect(m.tx).toBe(20)
    expect(m.ty).toBe(60)

    const inv = m.clone().invert()
    const round = m.clone().append(inv)

    expect(round.a).toBeCloseTo(1, 10)
    expect(round.d).toBeCloseTo(1, 10)
    expect(round.tx).toBeCloseTo(0, 10)

    m.identity()
    expect(m.toArray(true)).toEqual(new Matrix().toArray(true))
  })

  test('setTransform 与 decompose 往返', () => {
    const m = new Matrix()

    m.setTransform(10, 20, 0, 0, 2, 3, 0.5, 0, 0)

    const transform = {
      rotation: 0,
      skew: { x: 0, y: 0 },
      scale: { x: 1, y: 1 },
      position: { x: 0, y: 0 },
    }

    m.decompose(transform)
    expect(transform.rotation).toBeCloseTo(0.5, 6)
    expect(transform.scale.x).toBeCloseTo(2, 6)
    expect(transform.scale.y).toBeCloseTo(3, 6)
    expect(transform.position.x).toBe(10)
    expect(transform.position.y).toBe(20)
  })

  test('rotate', () => {
    const m = new Matrix().rotate(Math.PI / 2)

    expect(m.a).toBeCloseTo(0, 10)
    expect(m.b).toBeCloseTo(1, 10)
    expect(m.c).toBeCloseTo(-1, 10)
    expect(m.d).toBeCloseTo(0, 10)
  })
})

describe('GroupD8', () => {
  test('inv/add/sub/rotate180', () => {
    expect(GroupD8.inv(GroupD8.E)).toBe(GroupD8.E)
    expect(GroupD8.add(GroupD8.S, GroupD8.S)).toBe(GroupD8.W) // 90+90=180
    expect(GroupD8.sub(GroupD8.W, GroupD8.S)).toBe(GroupD8.S) // 180-90=90
    expect(GroupD8.rotate180(GroupD8.E)).toBe(GroupD8.W)
    expect(GroupD8.isSwapWidthHeight(GroupD8.S)).toBe(true)
    expect(GroupD8.isSwapWidthHeight(GroupD8.E)).toBe(false)
  })

  test('byDirection', () => {
    expect(GroupD8.byDirection(0, 10)).toBe(GroupD8.S)
    expect(GroupD8.byDirection(0, -10)).toBe(GroupD8.N)
    expect(GroupD8.byDirection(10, 0)).toBe(GroupD8.E)
    expect(GroupD8.byDirection(-10, 0)).toBe(GroupD8.W)
    expect(GroupD8.byDirection(10, 10)).toBe(GroupD8.SE)
  })

  test('matrixAppendRotationInv', () => {
    const m = new Matrix()

    GroupD8.matrixAppendRotationInv(m, GroupD8.S, 0, 0)
    // S 的逆为 N（270°），u 轴 (0,-1) v 轴 (1,0)
    expect(m.a).toBe(0)
    expect(m.b).toBe(-1)
    expect(m.c).toBe(1)
    expect(m.d).toBe(0)
  })
})