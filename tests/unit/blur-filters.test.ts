/**
 * P1-3 单元测试：滤镜全集（Blur/BlurX/BlurY/FXAA/Noise/Displacement）
 *
 * 对照 RPG Maker MV 项目 js/libs/pixi.js：
 * BlurFilter 32016-32151 / BlurXFilter 32193-32317 / BlurYFilter 32359-32482 /
 * 生成器 32484-32589 / DisplacementFilter 33174-33250 / FXAAFilter 33284-33302 /
 * NoiseFilter 33418-33480 / filters 索引模块 152（8 成员导出面）。
 */
import { describe, expect, test } from 'bun:test'
import { Rectangle } from '../../src/geometry/Rectangle'
import { Matrix } from '../../src/math/Matrix'
import { Point } from '../../src/math/Point'
import { settings } from '../../src/settings'
import { BLEND_MODES } from '../../src/const'
import { Filter } from '../../src/filters/Filter'
import type { FilterManagerLike } from '../../src/filters/Filter'
import { BlurFilter } from '../../src/filters/BlurFilter'
import { BlurXFilter } from '../../src/filters/BlurXFilter'
import { BlurYFilter } from '../../src/filters/BlurYFilter'
import { FXAAFilter } from '../../src/filters/FXAAFilter'
import { NoiseFilter } from '../../src/filters/NoiseFilter'
import { DisplacementFilter } from '../../src/filters/DisplacementFilter'
import { generateBlurFragSource } from '../../src/filters/generateBlurFragSource'
import { generateBlurVertSource } from '../../src/filters/generateBlurVertSource'
import { getMaxBlurKernelSize } from '../../src/filters/getMaxBlurKernelSize'
import { filters } from '../../src/index'
import type { RenderTarget as RenderTargetType } from '../../src/renderers/webgl/RenderTarget'
import type { Sprite as SpriteType } from '../../src/display/Sprite'
import type { Texture as TextureType } from '../../src/textures/Texture'

/** 渲染目标桩：仅提供滤镜读取的 size/destinationFrame */
function mockRT(width: number, height: number): RenderTargetType {
  return {
    size: new Rectangle(0, 0, width, height),
    destinationFrame: new Rectangle(0, 0, width, height),
  } as unknown as RenderTargetType
}

interface ApplyCall {
  filter: unknown
  input: RenderTargetType
  output: RenderTargetType
  clear?: boolean
}

/** FilterManager 桩：记录 applyFilter 序列与渲染目标借还 */
function mockManager(maxVaryings = 16) {
  const calls: ApplyCall[] = []
  const borrowed: RenderTargetType[] = []
  const returned: RenderTargetType[] = []
  const getRenderTargetArgs: Array<boolean | undefined> = []
  const spriteMatrixCalls: Array<{ out: Matrix; sprite: SpriteType }> = []

  const manager: FilterManagerLike = {
    renderer: {
      gl: {
        MAX_VARYING_VECTORS: 0x8b4b,
        getParameter: () => maxVaryings,
      } as unknown as WebGLRenderingContext,
    },
    applyFilter(filter, input, output, clear) {
      calls.push({ filter, input: input as RenderTargetType, output: output as RenderTargetType, clear })
    },
    getRenderTarget(clear) {
      getRenderTargetArgs.push(clear)
      const rt = mockRT(64, 64)

      borrowed.push(rt)

      return rt
    },
    returnRenderTarget(rt) {
      returned.push(rt)
    },
    calculateSpriteMatrix(out, sprite) {
      spriteMatrixCalls.push({ out: out as Matrix, sprite })

      return out
    },
  }

  return { manager, calls, borrowed, returned, getRenderTargetArgs, spriteMatrixCalls }
}

describe('模糊着色器生成器', () => {
  test('片元：核 5 的采样数与镜像权重', () => {
    const frag = generateBlurFragSource(5)

    expect(frag).toContain('varying vec2 vBlurTexCoords[5];')
    expect(frag.match(/texture2D/g)!.length).toBe(5)
    // 首尾权重镜像（0.153388），中心 0.250301
    expect(frag).toContain('vBlurTexCoords[0]) * 0.153388;')
    expect(frag).toContain('vBlurTexCoords[4]) * 0.153388;')
    expect(frag).toContain('vBlurTexCoords[2]) * 0.250301;')
  })

  test('顶点：x/y 方向与 sampleIndex 偏移（核 5 → -2.0..2.0）', () => {
    const vx = generateBlurVertSource(5, true)
    const vy = generateBlurVertSource(5, false)

    expect(vx).toContain('vBlurTexCoords[0] = aTextureCoord + vec2(-2.0 * strength, 0.0);')
    expect(vx).toContain('vBlurTexCoords[4] = aTextureCoord + vec2(2.0 * strength, 0.0);')
    expect(vy).toContain('vBlurTexCoords[0] = aTextureCoord + vec2(0.0, -2.0 * strength);')
    expect(vy).toContain('vBlurTexCoords[4] = aTextureCoord + vec2(0.0, 2.0 * strength);')
    expect(vx).toContain('varying vec2 vBlurTexCoords[5];')
  })

  test('getMaxBlurKernelSize：从 15 递减 2 直到不超过 MAX_VARYING_VECTORS', () => {
    const gl = (n: number) => ({ MAX_VARYING_VECTORS: 0x8b4b, getParameter: () => n }) as unknown as WebGLRenderingContext

    expect(getMaxBlurKernelSize(gl(16))).toBe(15)
    expect(getMaxBlurKernelSize(gl(15))).toBe(15)
    expect(getMaxBlurKernelSize(gl(14))).toBe(13)
    expect(getMaxBlurKernelSize(gl(8))).toBe(7)
    expect(getMaxBlurKernelSize(gl(6))).toBe(5)
    // 原版语义：maxVaryings=4 时得到 3（GAUSSIAN_VALUES 无此核，原版同样会崩溃）
    expect(getMaxBlurKernelSize(gl(4))).toBe(3)
  })
})

describe('BlurXFilter', () => {
  test('默认值：strength 8 / quality 4 / passes 4 / firstRun / padding 保持 Filter 缺省 4', () => {
    const f = new BlurXFilter()

    expect(f).toBeInstanceOf(Filter)
    expect(f.strength).toBe(8)
    expect(f.blur).toBe(8)
    expect(f.quality).toBe(4)
    expect(f._quality).toBe(4)
    expect(f.passes).toBe(4)
    expect(f.firstRun).toBe(true)
    // 构造函数直接写 strength（不走 blur 访问器）→ padding 仍是 Filter 缺省 4
    expect(f.padding).toBe(4)
    expect(f.resolution).toBe(settings.RESOLUTION)
    expect(f.vertexSrc).toContain('vBlurTexCoords[5]')
  })

  test('构造参数与 blur/quality 访问器', () => {
    const f = new BlurXFilter(2, 1, 2, 7)

    expect(f.strength).toBe(2)
    expect(f.quality).toBe(1)
    expect(f.passes).toBe(1)
    expect(f.resolution).toBe(2)
    expect(f.vertexSrc).toContain('vBlurTexCoords[7]')

    f.blur = -3
    expect(f.strength).toBe(-3)
    expect(f.padding).toBe(6)

    f.quality = 2
    expect(f._quality).toBe(2)
    expect(f.passes).toBe(2)
  })

  test('apply：firstRun 按 GL 能力再生成着色器（glShaderKey 不变，原版语义）', () => {
    const { manager } = mockManager(8)
    const f = new BlurXFilter(8, 1)
    const keyBefore = f.glShaderKey

    f.apply(manager, mockRT(64, 64), mockRT(64, 64), false)

    expect(f.firstRun).toBe(false)
    expect(f.vertexSrc).toContain('vBlurTexCoords[7]')
    expect(f.fragmentSrc).toContain('vBlurTexCoords[7]')
    expect(f.glShaderKey).toBe(keyBefore)
  })

  test('apply：strength uniform = 1/outW * (outW/inW) * strength / passes', () => {
    const { manager } = mockManager()
    const f = new BlurXFilter(8, 4)

    f.apply(manager, mockRT(128, 64), mockRT(64, 64), false)

    // 1/64 * (64/128) * 8 / 4 = 0.015625
    expect(f.uniforms.strength).toBe(0.015625)
  })

  test('apply：passes=1 直接单次 applyFilter（clear 透传）', () => {
    const { manager, calls, borrowed } = mockManager()
    const f = new BlurXFilter(8, 1)
    const input = mockRT(64, 64)
    const output = mockRT(64, 64)

    f.apply(manager, input, output, true)

    expect(calls.length).toBe(1)
    expect(calls[0]).toEqual({ filter: f, input, output, clear: true })
    expect(borrowed.length).toBe(0)
  })

  test('apply：passes=3 的 flip/flop 序列与目标借还', () => {
    const { manager, calls, borrowed, returned, getRenderTargetArgs } = mockManager()
    const f = new BlurXFilter(8, 3)
    const input = mockRT(64, 64)
    const output = mockRT(64, 64)

    f.apply(manager, input, output, false)

    expect(getRenderTargetArgs).toEqual([true])
    expect(borrowed.length).toBe(1)
    expect(returned).toEqual(borrowed)

    const rt = borrowed[0]

    expect(calls.map((c) => [c.input, c.output, c.clear])).toEqual([
      [input, rt, true],
      [rt, input, true],
      [input, output, false],
    ])
  })
})

describe('BlurYFilter', () => {
  test('默认值与 BlurXFilter 对称', () => {
    const f = new BlurYFilter()

    expect(f).toBeInstanceOf(Filter)
    expect(f.strength).toBe(8)
    expect(f.quality).toBe(4)
    expect(f.passes).toBe(4)
    expect(f.firstRun).toBe(true)
    expect(f.padding).toBe(4)
    expect(f.vertexSrc).toContain('vec2(0.0,')
  })

  test('apply：strength 按高度计算 + firstRun 再生成 y 向着色器', () => {
    const { manager } = mockManager(8)
    const f = new BlurYFilter(8, 4)

    f.apply(manager, mockRT(64, 128), mockRT(64, 64), false)

    expect(f.uniforms.strength).toBe(0.015625)
    expect(f.firstRun).toBe(false)
    expect(f.vertexSrc).toContain('vBlurTexCoords[7]')
    expect(f.vertexSrc).toContain('vec2(0.0,')
  })
})

describe('BlurFilter', () => {
  test('默认值：blur 8 / quality 4 / padding 16', () => {
    const f = new BlurFilter()

    expect(f).toBeInstanceOf(Filter)
    expect(f.blurXFilter).toBeInstanceOf(BlurXFilter)
    expect(f.blurYFilter).toBeInstanceOf(BlurYFilter)
    expect(f.blur).toBe(8)
    expect(f.blurX).toBe(8)
    expect(f.blurY).toBe(8)
    expect(f.quality).toBe(4)
    // blur 访问器：max(|8|,|8|)*2
    expect(f.padding).toBe(16)
    expect(f.resolution).toBe(settings.RESOLUTION)
  })

  test('blur/blurX/blurY 赋值联动 padding（取两轴最大绝对值*2）', () => {
    const f = new BlurFilter()

    f.blur = 3
    expect(f.blurXFilter.blur).toBe(3)
    expect(f.blurYFilter.blur).toBe(3)
    expect(f.padding).toBe(6)

    f.blurX = -5
    expect(f.blurXFilter.strength).toBe(-5)
    expect(f.blurYFilter.strength).toBe(3)
    expect(f.padding).toBe(10)

    f.blurY = 2
    expect(f.padding).toBe(10)
  })

  test('quality 同步到两个子滤镜的 passes', () => {
    const f = new BlurFilter(8, 2)

    expect(f.blurXFilter.passes).toBe(2)
    expect(f.blurYFilter.passes).toBe(2)

    f.quality = 3
    expect(f.blurXFilter.passes).toBe(3)
    expect(f.blurYFilter.passes).toBe(3)
  })

  test('blendMode 实际作用于 blurYFilter', () => {
    const f = new BlurFilter()

    expect(f.blendMode).toBe(BLEND_MODES.NORMAL)

    f.blendMode = BLEND_MODES.ADD
    expect(f.blurYFilter._blendMode).toBe(BLEND_MODES.ADD)
    expect(f.blurXFilter._blendMode).toBe(BLEND_MODES.NORMAL)
  })

  test('apply：X 遍 clear=true → 中间目标，Y 遍 clear=false → 输出', () => {
    const { manager, borrowed, returned, getRenderTargetArgs } = mockManager()
    const f = new BlurFilter()
    const input = mockRT(64, 64)
    const output = mockRT(64, 64)

    const xCalls: unknown[][] = []
    const yCalls: unknown[][] = []

    f.blurXFilter.apply = (_fm, i, o, clear) => { xCalls.push([i, o, clear]) }
    f.blurYFilter.apply = (_fm, i, o, clear) => { yCalls.push([i, o, clear]) }

    f.apply(manager, input, output)

    expect(getRenderTargetArgs).toEqual([true])
    expect(borrowed.length).toBe(1)
    expect(returned).toEqual(borrowed)
    expect(xCalls).toEqual([[input, borrowed[0], true]])
    expect(yCalls).toEqual([[borrowed[0], output, false]])
  })

  test('ES5 继承（.call(this) + Object.create）', () => {
    const Sub = function (this: BlurFilter) {
      BlurFilter.call(this, 4, 2)
    } as unknown as { new (): BlurFilter; prototype: BlurFilter }

    Sub.prototype = Object.create(BlurFilter.prototype)
    Sub.prototype.constructor = Sub

    const sub = new Sub()

    expect(sub).toBeInstanceOf(BlurFilter)
    expect(sub).toBeInstanceOf(Filter)
    expect(sub.blur).toBe(4)
    expect(sub.quality).toBe(2)
  })
})

describe('FXAAFilter', () => {
  test('着色器结构与 uniform 掩码', () => {
    const f = new FXAAFilter()

    expect(f).toBeInstanceOf(Filter)
    expect(f.vertexSrc).toContain('varying vec2 v_rgbNW;')
    expect(f.vertexSrc).toContain('void texcoords(')
    expect(f.fragmentSrc).toContain('#define FXAA_SPAN_MAX     8.0')
    expect(f.fragmentSrc).toContain('color = fxaa(uSampler, fragCoord, filterArea.xy')
    // projectionMatrix/uSampler/filterArea 均被掩码 → 无自定义 uniform
    expect(Object.keys(f.uniformData)).toEqual([])
    expect(f.padding).toBe(4)
    expect(f.enabled).toBe(true)
  })
})

describe('NoiseFilter', () => {
  test('默认值：noise 0.5 / seed 随机', () => {
    const f = new NoiseFilter()

    expect(f).toBeInstanceOf(Filter)
    expect(f.noise).toBe(0.5)
    expect(f.seed).toBeGreaterThanOrEqual(0)
    expect(f.seed).toBeLessThan(1)
    expect(f.uniforms.uNoise).toBe(0.5)
    expect(f.uniforms.uSeed).toBe(f.seed)
  })

  test('显式参数与访问器写入 uniforms', () => {
    const f = new NoiseFilter(0.2, 0.7)

    expect(f.noise).toBe(0.2)
    expect(f.seed).toBe(0.7)

    f.noise = 0.9
    f.seed = 0.1
    expect(f.uniforms.uNoise).toBe(0.9)
    expect(f.uniforms.uSeed).toBe(0.1)
  })

  test('片元：highp + rand 常量 + un-premultiply/premultiply', () => {
    const f = new NoiseFilter()

    expect(f.fragmentSrc).toContain('precision highp float;')
    expect(f.fragmentSrc).toContain('vec2(12.9898, 78.233)')
    expect(f.fragmentSrc).toContain('rand(gl_FragCoord.xy * uSeed)')
    expect(f.fragmentSrc).toContain('color.rgb /= color.a;')
    expect(f.fragmentSrc).toContain('color.rgb *= color.a;')
  })
})

describe('DisplacementFilter', () => {
  function mockSprite(): SpriteType {
    return { renderable: true, _texture: { baseTexture: {} } } as unknown as SpriteType
  }

  test('构造：renderable=false / uniforms / scale 缺省 20', () => {
    const sprite = mockSprite()
    const f = new DisplacementFilter(sprite)

    expect(f).toBeInstanceOf(Filter)
    expect(sprite.renderable).toBe(false)
    expect(f.maskSprite).toBe(sprite)
    expect(f.maskMatrix).toBeInstanceOf(Matrix)
    expect(f.uniforms.mapSampler).toBe(sprite._texture)
    expect(f.uniforms.filterMatrix).toBe(f.maskMatrix)
    expect(f.uniforms.scale).toEqual({ x: 1, y: 1 })
    expect(f.scale).toBeInstanceOf(Point)
    expect(f.scale.x).toBe(20)
    expect(f.scale.y).toBe(20)
  })

  test('scale 显式传参与 null 缺省', () => {
    expect(new DisplacementFilter(mockSprite(), 5).scale.x).toBe(5)
    expect(new DisplacementFilter(mockSprite(), null as unknown as number).scale.x).toBe(20)
    expect(new DisplacementFilter(mockSprite(), 0).scale.x).toBe(0)
  })

  test('map 访问器读写 uniforms.mapSampler', () => {
    const f = new DisplacementFilter(mockSprite())
    const other = { baseTexture: {} } as unknown as TextureType

    expect(f.map).toBe(f.uniforms.mapSampler as TextureType)

    f.map = other
    expect(f.uniforms.mapSampler).toBe(other)
  })

  test('apply：ratio 公式 + calculateSpriteMatrix + 无 clear 参数', () => {
    const { manager, calls, spriteMatrixCalls } = mockManager()
    const sprite = mockSprite()
    const f = new DisplacementFilter(sprite, 20)
    const input = mockRT(128, 64)
    const output = mockRT(64, 64)

    // destinationFrame.width=64 → ratio = 1/64 * (64/128) = 1/128
    f.apply(manager, input, output)

    expect(spriteMatrixCalls.length).toBe(1)
    expect(spriteMatrixCalls[0].out).toBe(f.maskMatrix)
    expect(spriteMatrixCalls[0].sprite).toBe(sprite)
    expect(f.uniforms.filterMatrix).toBe(f.maskMatrix)
    expect((f.uniforms.scale as { x: number; y: number }).x).toBe(20 / 128)
    expect((f.uniforms.scale as { x: number; y: number }).y).toBe(20 / 128)
    expect(calls.length).toBe(1)
    expect(calls[0].filter).toBe(f)
    expect(calls[0].clear).toBeUndefined()
  })

  test('ES5 继承（.call(this) + Object.create）', () => {
    const Sub = function (this: DisplacementFilter, sprite: SpriteType) {
      DisplacementFilter.call(this, sprite, 10)
    } as unknown as { new (sprite: SpriteType): DisplacementFilter; prototype: DisplacementFilter }

    Sub.prototype = Object.create(DisplacementFilter.prototype)
    Sub.prototype.constructor = Sub

    const sub = new Sub(mockSprite())

    expect(sub).toBeInstanceOf(DisplacementFilter)
    expect(sub).toBeInstanceOf(Filter)
    expect(sub.scale.x).toBe(10)
  })
})

describe('filters 命名空间导出面', () => {
  test('恰好 8 个成员（对照原版模块 152；AlphaFilter 不存在于 v4.5.4）', () => {
    expect(Object.keys(filters).sort()).toEqual([
      'BlurFilter',
      'BlurXFilter',
      'BlurYFilter',
      'ColorMatrixFilter',
      'DisplacementFilter',
      'FXAAFilter',
      'NoiseFilter',
      'VoidFilter',
    ])
    expect((filters as Record<string, unknown>).Filter).toBeUndefined()
    expect((filters as Record<string, unknown>).SpriteMaskFilter).toBeUndefined()
    expect((filters as Record<string, unknown>).AlphaFilter).toBeUndefined()

    for (const key of Object.keys(filters)) {
      expect(typeof (filters as Record<string, unknown>)[key]).toBe('function')
    }
  })
})