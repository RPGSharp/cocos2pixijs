/**
 * P1-1 单元测试：TextStyle / TextMetrics / Text / BitmapText
 *
 * 无 DOM 环境（bun）：覆盖 TextStyle 纯逻辑与各类原型链契约；
 * 测量/渲染等依赖 canvas 的行为在 tests/browser/text.spec.ts 验证。
 */
import { describe, expect, test } from 'bun:test'
import { TextStyle } from '../../src/text/TextStyle'
import { TextMetrics } from '../../src/text/TextMetrics'
import { Text } from '../../src/text/Text'
import { BitmapText } from '../../src/text/BitmapText'
import { Sprite } from '../../src/display/Sprite'
import { Container } from '../../src/display/Container'
import { TEXT_GRADIENT } from '../../src/const'

describe('TextStyle 默认值', () => {
  test('28 个默认属性与原版一致', () => {
    const s = new TextStyle()

    expect(s.align).toBe('left')
    expect(s.breakWords).toBe(false)
    expect(s.dropShadow).toBe(false)
    expect(s.dropShadowAlpha).toBe(1)
    expect(s.dropShadowAngle).toBe(Math.PI / 6)
    expect(s.dropShadowBlur).toBe(0)
    expect(s.dropShadowColor).toBe('black')
    expect(s.dropShadowDistance).toBe(5)
    expect(s.fill).toBe('black')
    expect(s.fillGradientType).toBe(TEXT_GRADIENT.LINEAR_VERTICAL)
    expect(s.fillGradientStops).toEqual([])
    expect(s.fontFamily).toBe('Arial')
    expect(s.fontSize).toBe(26)
    expect(s.fontStyle).toBe('normal')
    expect(s.fontVariant).toBe('normal')
    expect(s.fontWeight).toBe('normal')
    expect(s.letterSpacing).toBe(0)
    expect(s.lineHeight).toBe(0)
    expect(s.lineJoin).toBe('miter')
    expect(s.miterLimit).toBe(10)
    expect(s.padding).toBe(0)
    expect(s.stroke).toBe('black')
    expect(s.strokeThickness).toBe(0)
    expect(s.textBaseline).toBe('alphabetic')
    expect(s.trim).toBe(false)
    expect(s.wordWrap).toBe(false)
    expect(s.wordWrapWidth).toBe(100)
    expect(s.leading).toBe(0)
  })

  test('构造参数覆盖默认值', () => {
    const s = new TextStyle({ fontSize: 30, fill: 'red', wordWrap: true })

    expect(s.fontSize).toBe(30)
    expect(s.fill).toBe('red')
    expect(s.wordWrap).toBe(true)
    expect(s.fontFamily).toBe('Arial')
  })
})

describe('TextStyle styleID', () => {
  test('构造过程触发 setter：默认 28 次自增，覆盖项额外自增', () => {
    // Object.assign(this, defaultStyle, style) 逐项触发 setter（与原版一致）
    expect(new TextStyle().styleID).toBe(28)
    expect(new TextStyle({ fontSize: 30 }).styleID).toBe(29)
    expect(new TextStyle({ fontSize: 26 }).styleID).toBe(28)
  })

  test('同值赋值不自增，异值自增', () => {
    const s = new TextStyle()
    const id = s.styleID

    s.fontSize = 26
    expect(s.styleID).toBe(id)

    s.fontSize = 30
    expect(s.styleID).toBe(id + 1)

    s.align = 'left'
    expect(s.styleID).toBe(id + 1)

    s.align = 'center'
    expect(s.styleID).toBe(id + 2)
  })

  test('fillGradientStops 按内容比较', () => {
    const s = new TextStyle({ fillGradientStops: [0.2, 0.8] })
    const id = s.styleID

    s.fillGradientStops = [0.2, 0.8]
    expect(s.styleID).toBe(id)

    s.fillGradientStops = [0.3, 0.8]
    expect(s.styleID).toBe(id + 1)

    s.fillGradientStops = [0.3]
    expect(s.styleID).toBe(id + 2)
  })
})

describe('TextStyle 颜色归一化', () => {
  test('fill：数字 → #rrggbb，0x 字符串 → #', () => {
    const s = new TextStyle()

    s.fill = 0xff0000
    expect(s.fill as unknown as string).toBe('#ff0000')

    s.fill = '0x00ff00'
    expect(s.fill).toBe('#00ff00')

    s.fill = 'blue'
    expect(s.fill).toBe('blue')
  })

  test('fill 数组就地转换并返回原引用', () => {
    const s = new TextStyle()
    const colors: Array<string | number> = [0xff0000, '0x00ff00', 'blue']

    s.fill = colors
    expect(s.fill).toBe(colors)
    expect(colors).toEqual(['#ff0000', '#00ff00', 'blue'])
  })

  test('stroke / dropShadowColor 同样归一化', () => {
    const s = new TextStyle()

    s.stroke = 0x123456
    expect(s.stroke as unknown as string).toBe('#123456')

    s.dropShadowColor = 0xabcdef
    expect(s.dropShadowColor as unknown as string).toBe('#abcdef')
  })
})

describe('TextStyle clone/reset/toFontString', () => {
  test('clone：值相等且相互独立', () => {
    const s = new TextStyle({ fontSize: 30, fill: 'red', align: 'center' })
    const c = s.clone()

    expect(c).not.toBe(s)
    expect(c.fontSize).toBe(30)
    expect(c.fill).toBe('red')
    expect(c.align).toBe('center')

    c.fontSize = 40
    expect(s.fontSize).toBe(30)
  })

  test('reset：恢复默认值', () => {
    const s = new TextStyle({ fontSize: 30, fill: 'red', wordWrap: true })

    s.reset()
    expect(s.fontSize).toBe(26)
    expect(s.fill).toBe('black')
    expect(s.wordWrap).toBe(false)
  })

  test('toFontString：默认样式', () => {
    expect(new TextStyle().toFontString()).toBe('normal normal normal 26px "Arial"')
  })

  test('toFontString：字符串 fontSize 保留单位', () => {
    const s = new TextStyle({ fontSize: '20pt' })

    expect(s.toFontString()).toBe('normal normal normal 20pt "Arial"')
  })

  test('toFontString：多字体族逐个加引号', () => {
    const s = new TextStyle({ fontFamily: 'Times New Roman, Arial' })

    expect(s.toFontString()).toBe('normal normal normal 26px "Times New Roman","Arial"')
  })

  test('toFontString：已带引号不重复加引号', () => {
    const s = new TextStyle({ fontFamily: '"Arial"' })

    expect(s.toFontString()).toBe('normal normal normal 26px "Arial"')
  })

  test('toFontString：数组字体族', () => {
    const s = new TextStyle({ fontFamily: ['Times New Roman', 'Arial'] })

    expect(s.toFontString()).toBe('normal normal normal 26px "Times New Roman","Arial"')
  })

  test('toFontString：fontStyle/fontVariant/fontWeight 参与拼接', () => {
    const s = new TextStyle({ fontStyle: 'italic', fontVariant: 'small-caps', fontWeight: 'bold', fontSize: 12 })

    expect(s.toFontString()).toBe('italic small-caps bold 12px "Arial"')
  })
})

describe('TextStyle ES5 契约', () => {
  test('instanceof 与 .call(this) 继承', () => {
    const s = new TextStyle()

    expect(s instanceof TextStyle).toBe(true)

    // 子类宿主：原型链含 TextStyle.prototype，.call 时 setter 正常触发
    const host = Object.create(TextStyle.prototype) as Record<string, unknown>

    ;(TextStyle as unknown as (this: Record<string, unknown>, style?: object) => void).call(host, { fontSize: 18 })
    expect(host.fontSize).toBe(18)
    expect(host.styleID).toBe(29)
  })
})

describe('TextMetrics 结构', () => {
  test('构造函数保存全部测量字段', () => {
    const style = new TextStyle()
    const fontProperties = { ascent: 20, descent: 5, fontSize: 25 }
    const m = new TextMetrics('hi', style, 30, 25, ['hi'], [30], 25, 30, fontProperties)

    expect(m.text).toBe('hi')
    expect(m.style).toBe(style)
    expect(m.width).toBe(30)
    expect(m.height).toBe(25)
    expect(m.lines).toEqual(['hi'])
    expect(m.lineWidths).toEqual([30])
    expect(m.lineHeight).toBe(25)
    expect(m.maxLineWidth).toBe(30)
    expect(m.fontProperties).toBe(fontProperties)
  })

  test('静态方法与缓存就绪（测量行为在浏览器测试验证）', () => {
    expect(typeof TextMetrics.measureText).toBe('function')
    expect(typeof TextMetrics.wordWrap).toBe('function')
    expect(typeof TextMetrics.measureFont).toBe('function')
    expect(TextMetrics._fonts).toEqual({})
  })
})

describe('Text / BitmapText 原型链契约', () => {
  test('Text 是 Sprite 子类，原型方法齐全', () => {
    expect(Text.prototype instanceof Sprite).toBe(true)
    expect(typeof Text.prototype.updateText).toBe('function')
    expect(typeof Text.prototype.drawLetterSpacing).toBe('function')
    expect(typeof Text.prototype.updateTexture).toBe('function')
    expect(typeof Text.prototype._generateFillStyle).toBe('function')
    expect(typeof Text.prototype._renderCanvas).toBe('function')
    expect(typeof Text.prototype.renderWebGL).toBe('function')
  })

  test('BitmapText 是 Container 子类，静态字体缓存就绪', () => {
    expect(BitmapText.prototype instanceof Container).toBe(true)
    expect(typeof BitmapText.prototype.updateText).toBe('function')
    expect(typeof BitmapText.prototype.validate).toBe('function')
    expect(typeof BitmapText.registerFont).toBe('function')
    expect(BitmapText.fonts).toEqual({})
  })
})