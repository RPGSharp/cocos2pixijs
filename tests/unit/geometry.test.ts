import { describe, expect, test } from 'bun:test'
import { Circle, Ellipse, Polygon, Rectangle, RoundedRectangle } from '../../src/geometry'
import { Point } from '../../src/math'
import { SHAPES } from '../../src/const'

describe('Rectangle', () => {
  test('构造与 type', () => {
    const r = new Rectangle(1, 2, 3, 4)

    expect(r.type).toBe(SHAPES.RECT)
    expect(r.left).toBe(1)
    expect(r.right).toBe(4)
    expect(r.top).toBe(2)
    expect(r.bottom).toBe(6)
  })

  test('contains（半开区间）', () => {
    const r = new Rectangle(0, 0, 10, 10)

    expect(r.contains(0, 0)).toBe(true)
    expect(r.contains(9.9, 9.9)).toBe(true)
    expect(r.contains(10, 10)).toBe(false)
    expect(new Rectangle(0, 0, 0, 0).contains(0, 0)).toBe(false)
  })

  test('pad', () => {
    const r = new Rectangle(10, 10, 10, 10)

    r.pad(2)
    expect(r.x).toBe(8)
    expect(r.y).toBe(8)
    expect(r.width).toBe(14)
    expect(r.height).toBe(14)

    r.pad(1, 3)
    expect(r.x).toBe(7)
    expect(r.y).toBe(5)
    expect(r.width).toBe(16)
    expect(r.height).toBe(20)
  })

  test('fit（WindowLayer 遮罩依赖，保留原版 quirks）', () => {
    const r = new Rectangle(0, 0, 100, 100)

    r.fit(new Rectangle(10, 20, 30, 40))
    expect(r.x).toBe(10)
    expect(r.y).toBe(20)
    // 原版算法：width 先 += this.x 再裁剪 → rectangle.width - this.x
    expect(r.width).toBe(20)
    expect(r.height).toBe(20)

    // 完全不相交（rect.right < 移动后的 x）时退化为 0
    const r2 = new Rectangle(0, 0, 100, 100)

    r2.fit(new Rectangle(20, 20, 5, 5))
    expect(r2.width).toBe(0)
    expect(r2.height).toBe(0)
  })

  test('enlarge/copy/clone/EMPTY', () => {
    const r = new Rectangle(0, 0, 10, 10)

    r.enlarge(new Rectangle(5, 5, 10, 10))
    expect(r.width).toBe(15)
    expect(r.height).toBe(15)

    const c = r.clone()

    expect(c).not.toBe(r)
    expect(c.x).toBe(r.x)

    const d = new Rectangle()

    d.copy(r)
    expect(d.width).toBe(15)

    expect(Rectangle.EMPTY.width).toBe(0)
    expect(Rectangle.EMPTY).not.toBe(Rectangle.EMPTY)
  })
})

describe('Circle/Ellipse', () => {
  test('Circle contains/getBounds', () => {
    const c = new Circle(5, 5, 5)

    expect(c.type).toBe(SHAPES.CIRC)
    expect(c.contains(5, 5)).toBe(true)
    expect(c.contains(10, 5)).toBe(true)
    expect(c.contains(11, 5)).toBe(false)
    expect(c.getBounds().width).toBe(10)
  })

  test('Ellipse contains（半宽半高）', () => {
    const e = new Ellipse(0, 0, 10, 5)

    expect(e.type).toBe(SHAPES.ELIP)
    expect(e.contains(10, 0)).toBe(true)
    expect(e.contains(0, 5)).toBe(true)
    expect(e.contains(10, 5)).toBe(false)
  })
})

describe('Polygon', () => {
  test('扁平数组构造与 contains', () => {
    const p = new Polygon([0, 0, 10, 0, 10, 10, 0, 10])

    expect(p.type).toBe(SHAPES.POLY)
    expect(p.closed).toBe(true)
    expect(p.contains(5, 5)).toBe(true)
    expect(p.contains(15, 5)).toBe(false)
  })

  test('Point 数组构造', () => {
    const p = new Polygon([new Point(0, 0), new Point(10, 0), new Point(10, 10)])

    expect(p.points).toEqual([0, 0, 10, 0, 10, 10])
  })

  test('展开参数构造与 close/clone', () => {
    const p = new Polygon(0, 0, 10, 0, 10, 10)

    p.close()
    expect(p.points.length).toBe(8)
    expect(p.points[6]).toBe(0)

    const c = p.clone()

    expect(c.points).toEqual(p.points)
    expect(c.points).not.toBe(p.points)
  })
})

describe('RoundedRectangle', () => {
  test('contains', () => {
    const r = new RoundedRectangle(0, 0, 100, 100, 10)

    expect(r.type).toBe(SHAPES.RREC)
    expect(r.contains(50, 50)).toBe(true)
    expect(r.contains(0, 0)).toBe(false) // 圆角外
    expect(r.contains(10, 0)).toBe(true)
    expect(r.contains(100, 100)).toBe(false)
  })
})