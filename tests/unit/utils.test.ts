import { describe, expect, test } from 'bun:test'
import {
  createIndicesForQuads,
  correctBlendMode,
  decomposeDataUri,
  EventEmitter,
  getResolutionOfUrl,
  getUrlFileExtension,
  hex2rgb,
  hex2string,
  isPow2,
  nextPow2,
  pluginTarget,
  premultiplyRgba,
  premultiplyTint,
  premultiplyTintToRgba,
  removeItems,
  rgb2hex,
  sign,
  uid,
} from '../../src/utils'
import { BLEND_MODES } from '../../src/const'

describe('颜色工具', () => {
  test('hex2rgb/hex2string/rgb2hex', () => {
    expect(hex2rgb(0xff8040)).toEqual([1, 128 / 255, 64 / 255])
    expect(hex2string(0xff00ff)).toBe('#ff00ff')
    expect(hex2string(0x000001)).toBe('#000001')
    expect(rgb2hex([1, 1, 1])).toBe(0xffffff)
  })

  test('premultiplyTint', () => {
    expect(premultiplyTint(0xffffff, 1)).toBe((255 << 24) + 0xffffff)
    expect(premultiplyTint(0xffffff, 0)).toBe(0)
    const half = premultiplyTint(0xffffff, 0.5)

    expect(half >>> 24).toBe(127)
    expect((half >> 16) & 0xff).toBe(128)
  })

  test('premultiplyRgba/premultiplyTintToRgba', () => {
    const out = premultiplyRgba([1, 0.5, 0], 0.5)

    expect(Array.from(out)).toEqual([0.5, 0.25, 0, 0.5])

    const out2 = premultiplyTintToRgba(0xff0000, 0.5)

    expect(out2[0]).toBeCloseTo(0.5, 6)
    expect(out2[3]).toBe(0.5)

    const out3 = premultiplyTintToRgba(0xff0000, 0.5, undefined, false)

    expect(out3[0]).toBeCloseTo(1, 6)
  })

  test('correctBlendMode（[npm, pm] 方向）', () => {
    // premultiplied=true → pm 表：NPM 变体归一为普通变体
    expect(correctBlendMode(BLEND_MODES.NORMAL, true)).toBe(BLEND_MODES.NORMAL)
    expect(correctBlendMode(BLEND_MODES.NORMAL_NPM, true)).toBe(BLEND_MODES.NORMAL)
    // premultiplied=false → npm 表：普通变体转 NPM
    expect(correctBlendMode(BLEND_MODES.NORMAL, false)).toBe(BLEND_MODES.NORMAL_NPM)
    expect(correctBlendMode(BLEND_MODES.MULTIPLY, true)).toBe(BLEND_MODES.MULTIPLY)
  })
})

describe('通用工具', () => {
  test('uid 递增', () => {
    const a = uid()
    const b = uid()

    expect(b).toBe(a + 1)
  })

  test('removeItems', () => {
    const arr = [0, 1, 2, 3, 4]

    removeItems(arr, 1, 2)
    expect(arr).toEqual([0, 3, 4])

    removeItems(arr, 10, 1) // 越界无操作
    expect(arr).toEqual([0, 3, 4])

    removeItems(arr, 2, 100) // 截断到末尾
    expect(arr).toEqual([0, 3])
  })

  test('createIndicesForQuads', () => {
    const indices = createIndicesForQuads(2)

    expect(Array.from(indices)).toEqual([0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7])
  })

  test('sign', () => {
    expect(sign(0)).toBe(0)
    expect(sign(-5)).toBe(-1)
    expect(sign(5)).toBe(1)
  })

  test('bit-twiddle', () => {
    expect(isPow2(256)).toBe(true)
    expect(isPow2(255)).toBe(false)
    expect(isPow2(0)).toBe(false)
    expect(nextPow2(255)).toBe(256)
    expect(nextPow2(256)).toBe(256)
    expect(nextPow2(0)).toBe(1)
  })

  test('url 工具', () => {
    expect(getResolutionOfUrl('img***x@2x.png')).toBe(2)
    expect(getResolutionOfUrl('img/a.png')).toBe(1)
    expect(getUrlFileExtension('img/a.PNG?v=1')).toBe('png')
    expect(decomposeDataUri('data:image/png;base64,AAAA')?.subType).toBe('png')
    expect(decomposeDataUri('not-a-data-uri')).toBeUndefined()
  })
})

describe('EventEmitter', () => {
  test('on/emit/context', () => {
    const ee = new EventEmitter()
    const ctx = { value: 42 }
    let received: unknown

    ee.on('test', function (this: typeof ctx, arg: unknown) {
      received = arg
      expect(this.value).toBe(42)
    }, ctx)

    expect(ee.emit('test', 'hello')).toBe(true)
    expect(received).toBe('hello')
    expect(ee.emit('missing')).toBe(false)
  })

  test('once 只触发一次', () => {
    const ee = new EventEmitter()
    let count = 0

    ee.once('e', () => count++)
    ee.emit('e')
    ee.emit('e')
    expect(count).toBe(1)
  })

  test('多监听器与 removeListener/off', () => {
    const ee = new EventEmitter()
    let a = 0
    let b = 0
    const fnA = () => a++
    const fnB = () => b++

    ee.on('e', fnA)
    ee.on('e', fnB)
    ee.emit('e')
    expect(a).toBe(1)
    expect(b).toBe(1)

    ee.off('e', fnA)
    ee.emit('e')
    expect(a).toBe(1)
    expect(b).toBe(2)

    ee.removeAllListeners('e')
    ee.emit('e')
    expect(b).toBe(2)
    expect(ee.listeners('e', true)).toBe(false)
  })

  test('eventNames/listeners', () => {
    const ee = new EventEmitter()
    const fn = () => {}

    ee.on('alpha', fn)
    ee.on('beta', fn)
    expect(ee.eventNames()).toEqual(['alpha', 'beta'])
    expect(ee.listeners('alpha')).toEqual([fn])
  })

  test('.call 继承（DisplayObject 模式）', () => {
    function Sub(this: EventEmitter) {
      EventEmitter.call(this)
    }
    Sub.prototype = Object.create(EventEmitter.prototype)
    Sub.prototype.constructor = Sub

    const s = new (Sub as unknown as { new (): EventEmitter })()
    let fired = false

    s.on('removed', () => {
      fired = true
    })
    s.emit('removed')
    expect(fired).toBe(true)
  })
})

describe('pluginTarget', () => {
  test('registerPlugin/initPlugins/destroyPlugins', () => {
    let destroyed = 0

    function Ctor(this: { name: string }) {
      this.name = 'plugin'
    }
    Ctor.prototype.destroy = () => destroyed++

    function Renderer(this: { plugins: Record<string, unknown> | null }) {
      this.plugins = null
    }

    pluginTarget(Renderer as never)
    ;(Renderer as unknown as { registerPlugin(n: string, c: unknown): void }).registerPlugin('p', Ctor)

    const r = new (Renderer as unknown as { new (): { plugins: Record<string, { name: string; destroy(): void }> | null; initPlugins(): void; destroyPlugins(): void } })()

    r.initPlugins()
    expect(r.plugins!.p.name).toBe('plugin')

    r.destroyPlugins()
    expect(destroyed).toBe(1)
    expect(r.plugins).toBeNull()
  })
})