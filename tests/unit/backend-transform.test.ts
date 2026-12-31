import { describe, expect, test } from 'bun:test'
import { flipMatrixY, flipY, pixiToCcSpriteMatrix } from '../../src/backend/cocos2d/transform'

describe('坐标系帮助函数', () => {
  test('flipY', () => {
    expect(flipY(0, 624)).toBe(624)
    expect(flipY(624, 624)).toBe(0)
    expect(flipY(100, 624)).toBe(524)
  })

  test('flipMatrixY 互逆', () => {
    const m = { a: 2, b: 0.5, c: -0.3, d: 1.5, tx: 10, ty: 20 }
    const flipped = flipMatrixY(m, 624)

    expect(flipped.a).toBe(2)
    expect(flipped.b).toBe(-0.5)
    expect(flipped.c).toBe(0.3)
    expect(flipped.d).toBe(1.5)
    expect(flipped.tx).toBe(10)
    expect(flipped.ty).toBe(604)

    const back = flipMatrixY(flipped, 624)

    expect(back).toEqual(m)
  })
})

describe('pixiToCcSpriteMatrix（精灵桥接）', () => {
  // cc.Sprite.CanvasRenderCmd.rendering 在局部 (0,-h) 画 w×h；
  // wrapper.setTransform 映射 (a,-b,-c,d,tx,H-ty)。
  // 桥接后屏幕落点应与 PIXI setTransform + drawImage(dx,dy) 一致。
  function ccScreenPoint(m: { a: number; b: number; c: number; d: number; tx: number; ty: number }, lx: number, ly: number, H: number) {
    // wrapper.setTransform(wt,1,1) 后的 ctx 变换作用于局部点
    return {
      x: m.a * lx - m.c * ly + m.tx,
      y: -m.b * lx + m.d * ly + (H - m.ty),
    }
  }

  function pixiScreenPoint(wt: { a: number; b: number; c: number; d: number; tx: number; ty: number }, dx: number, dy: number, lx: number, ly: number, res: number) {
    // PIXI: setTransform(a,b,c,d,tx*res,ty*res) + drawImage 目标 (dx*res, dy*res)，局部增量 (lx*res, ly*res)
    const px = (dx + lx) * res
    const py = (dy + ly) * res

    return {
      x: wt.a * px + wt.c * py + wt.tx * res,
      y: wt.b * px + wt.d * py + wt.ty * res,
    }
  }

  test('单位矩阵 + anchor 偏移，四角逐点一致', () => {
    const wt = { a: 1, b: 0, c: 0, d: 1, tx: 100, ty: 50 }
    const w = 10
    const h = 20
    const dx = -5 // anchor 0.5
    const dy = -10
    const res = 1
    const H = 624

    const cc = pixiToCcSpriteMatrix(wt, dx, dy, h, res, H)

    // cc 局部四角：(0,-h),(w,-h),(w,0),(0,0)；PIXI 局部增量：(0,0),(w,0),(w,h),(0,h)
    const corners: Array<[number, number, number, number]> = [
      [0, -h, 0, 0],
      [w, -h, w, 0],
      [w, 0, w, h],
      [0, 0, 0, h],
    ]

    for (const [clx, cly, plx, ply] of corners) {
      const p1 = ccScreenPoint(cc, clx, cly, H)
      const p2 = pixiScreenPoint(wt, dx, dy, plx, ply, res)

      expect(p1.x).toBeCloseTo(p2.x, 9)
      expect(p1.y).toBeCloseTo(p2.y, 9)
    }
  })

  test('缩放/旋转/斜切 + resolution=2 逐点一致', () => {
    const wt = { a: 1.5, b: 0.4, c: -0.2, d: 0.9, tx: 30, ty: 70 }
    const w = 16
    const h = 8
    const dx = -3
    const dy = -2
    const res = 2
    const H = 480

    const cc = pixiToCcSpriteMatrix(wt, dx, dy, h, res, H)

    const corners: Array<[number, number, number, number]> = [
      [0, -h, 0, 0],
      [w, -h, w, 0],
      [w, 0, w, h],
      [0, 0, 0, h],
    ]

    for (const [clx, cly, plx, ply] of corners) {
      const p1 = ccScreenPoint(cc, clx, cly, H)
      const p2 = pixiScreenPoint(wt, dx, dy, plx, ply, res)

      expect(p1.x).toBeCloseTo(p2.x, 9)
      expect(p1.y).toBeCloseTo(p2.y, 9)
    }
  })
})