/**
 * M9 单元测试：滤镜坐标变换 / FilterState / ColorMatrixFilter / SpriteMaskFilter
 */
import { describe, expect, test } from 'bun:test'
import { Matrix } from '../../src/math/Matrix'
import { Rectangle } from '../../src/geometry/Rectangle'
import { Filter } from '../../src/filters/Filter'
import { ColorMatrixFilter } from '../../src/filters/ColorMatrixFilter'
import { SpriteMaskFilter } from '../../src/filters/SpriteMaskFilter'
import {
  calculateScreenSpaceMatrix,
  calculateNormalizedScreenSpaceMatrix,
  calculateSpriteMatrix,
} from '../../src/filters/filterTransforms'
import { FilterState } from '../../src/renderers/webgl/FilterManager'
import type { Sprite as SpriteType } from '../../src/display/Sprite'

describe('filterTransforms', () => {
  test('calculateScreenSpaceMatrix：filterArea → 屏幕空间', () => {
    const out = new Matrix()
    const area = new Rectangle(10, 20, 100, 50)

    calculateScreenSpaceMatrix(out, area, { width: 200, height: 100 })

    expect(out.a).toBe(200)
    expect(out.d).toBe(100)
    expect(out.tx).toBe(10)
    expect(out.ty).toBe(20)
  })

  test('calculateNormalizedScreenSpaceMatrix：filterArea → 0..1', () => {
    const out = new Matrix()
    const area = new Rectangle(10, 20, 100, 50)

    calculateNormalizedScreenSpaceMatrix(out, area, { width: 200, height: 100 })

    expect(out.a).toBe(2)
    expect(out.d).toBe(2)
    // scale 同时缩放 tx/ty：0.05*2 / 0.2*2
    expect(out.tx).toBeCloseTo(0.1)
    expect(out.ty).toBeCloseTo(0.4)
  })

  test('calculateSpriteMatrix：精灵变换映射（含原版 ty 除法 quirk）', () => {
    const worldTransform = new Matrix()

    worldTransform.tx = 32
    worldTransform.ty = 16

    const sprite = {
      worldTransform,
      anchor: { x: 0, y: 0 },
      _texture: { baseTexture: { width: 64, height: 64 } },
    } as unknown as SpriteType

    const out = new Matrix()

    calculateSpriteMatrix(out, new Rectangle(0, 0, 64, 64), { width: 128, height: 128 }, sprite)

    expect(out.a).toBe(2)
    expect(out.d).toBe(2)
    expect(out.tx).toBeCloseTo(-0.5)
    expect(out.ty).toBeCloseTo(-0.25)
  })
})

describe('FilterState', () => {
  test('默认值（对照原版 18692-18705 行）', () => {
    const state = new FilterState()

    expect(state.renderTarget).toBeNull()
    expect(state.sourceFrame).toBeInstanceOf(Rectangle)
    expect(state.destinationFrame).toBeInstanceOf(Rectangle)
    expect(state.filters).toEqual([])
    expect(state.target).toBeNull()
    expect(state.resolution).toBe(1)
  })
})

describe('ColorMatrixFilter', () => {
  test('toBGR/reset 矩阵与 alpha 访问器', () => {
    const cm = new ColorMatrixFilter()

    expect(cm.alpha).toBe(1)

    cm.toBGR()
    expect(Array.from(cm.uniforms.m as number[])).toEqual([0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0])

    cm.alpha = 0.5
    expect(cm.uniforms.uAlpha).toBe(0.5)

    cm.reset()
    expect(Array.from(cm.uniforms.m as number[])).toEqual([1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0])
  })

  test('ES5 继承（MV ToneFilter 方式）', () => {
    const ToneFilter = function (this: ColorMatrixFilter) {
      ColorMatrixFilter.call(this)
    } as unknown as { new (): ColorMatrixFilter; prototype: ColorMatrixFilter }

    ToneFilter.prototype = Object.create(ColorMatrixFilter.prototype)
    ToneFilter.prototype.constructor = ToneFilter

    const tone = new ToneFilter()

    expect(tone).toBeInstanceOf(ColorMatrixFilter)
    expect(tone).toBeInstanceOf(Filter)
    expect(tone.alpha).toBe(1)
  })
})

describe('SpriteMaskFilter', () => {
  test('构造：renderable=false + maskSprite/maskMatrix', () => {
    const sprite = { renderable: true } as unknown as SpriteType
    const filter = new SpriteMaskFilter(sprite)

    expect(filter).toBeInstanceOf(Filter)
    expect(filter.maskSprite).toBe(sprite)
    expect(sprite.renderable).toBe(false)
    expect(filter.maskMatrix).toBeInstanceOf(Matrix)
    expect(typeof filter.glShaderKey).toBe('number')
  })
})