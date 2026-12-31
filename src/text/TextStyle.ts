/**
 * PIXI.TextStyle —— 文本样式（对照 pixi.js 23278-24049 行）
 *
 * 语义要点：
 * - 构造时 styleID = 0，随后 Object.assign(this, defaultStyle, style) 逐项触发
 *   setter，与原版一样在构造过程中累加 styleID；
 * - 每个属性 setter 仅在值变化时 styleID++（Text 借此判断样式脏标记）；
 * - fill/stroke/dropShadowColor 经 getColor 归一化（数字 → '#rrggbb'，'0x…' → '#…'，
 *   数组就地转换并返回原引用）；
 * - fillGradientStops 以逐元素比较（areArraysEqual）判断是否变化；
 * - 访问器定义在原型上且不可枚举（与原版 _createClass 行为一致）。
 */
import { TEXT_GRADIENT } from '../const'
import { hex2string } from '../utils'

/** 构造参数：全部可选的样式字段 */
export interface TextStyleOptions {
  align?: string
  breakWords?: boolean
  dropShadow?: boolean
  dropShadowAlpha?: number
  dropShadowAngle?: number
  dropShadowBlur?: number
  dropShadowColor?: string | number | Array<string | number>
  dropShadowDistance?: number
  fill?: string | number | Array<string | number> | CanvasGradient | CanvasPattern
  fillGradientType?: number
  fillGradientStops?: number[]
  fontFamily?: string | string[]
  fontSize?: number | string
  fontStyle?: string
  fontVariant?: string
  fontWeight?: string
  leading?: number
  letterSpacing?: number
  lineHeight?: number
  lineJoin?: string
  miterLimit?: number
  padding?: number
  stroke?: string | number
  strokeThickness?: number
  textBaseline?: string
  trim?: boolean
  wordWrap?: boolean
  wordWrapWidth?: number
}

export interface TextStyle {
  /** 样式版本号：任一属性变化时自增 */
  styleID: number
  align: string
  breakWords: boolean
  dropShadow: boolean
  dropShadowAlpha: number
  dropShadowAngle: number
  dropShadowBlur: number
  dropShadowColor: string | number | Array<string | number>
  dropShadowDistance: number
  fill: string | number | Array<string | number> | CanvasGradient | CanvasPattern
  fillGradientType: number
  fillGradientStops: number[]
  fontFamily: string | string[]
  fontSize: number | string
  fontStyle: string
  fontVariant: string
  fontWeight: string
  leading: number
  letterSpacing: number
  lineHeight: number
  lineJoin: string
  miterLimit: number
  padding: number
  stroke: string | number
  strokeThickness: number
  textBaseline: string
  trim: boolean
  wordWrap: boolean
  wordWrapWidth: number

  clone(): TextStyle
  reset(): void
  toFontString(): string
}

export interface TextStyleConstructor {
  new (style?: TextStyleOptions): TextStyle
  (style?: TextStyleOptions): void
  prototype: TextStyle
}

/** 默认样式（键序与原版一致，leading 在末尾） */
const defaultStyle = {
  align: 'left',
  breakWords: false,
  dropShadow: false,
  dropShadowAlpha: 1,
  dropShadowAngle: Math.PI / 6,
  dropShadowBlur: 0,
  dropShadowColor: 'black',
  dropShadowDistance: 5,
  fill: 'black',
  fillGradientType: TEXT_GRADIENT.LINEAR_VERTICAL,
  fillGradientStops: [] as number[],
  fontFamily: 'Arial',
  fontSize: 26,
  fontStyle: 'normal',
  fontVariant: 'normal',
  fontWeight: 'normal',
  letterSpacing: 0,
  lineHeight: 0,
  lineJoin: 'miter',
  miterLimit: 10,
  padding: 0,
  stroke: 'black',
  strokeThickness: 0,
  textBaseline: 'alphabetic',
  trim: false,
  wordWrap: false,
  wordWrapWidth: 100,
  leading: 0,
}

export const TextStyle = function (this: TextStyle, style?: TextStyleOptions) {
  this.styleID = 0

  Object.assign(this, defaultStyle, style)
} as TextStyleConstructor

/** 克隆：仅复制 defaultStyle 中声明的属性 */
TextStyle.prototype.clone = function (this: TextStyle): TextStyle {
  const clonedProperties: Record<string, unknown> = {}

  for (const key in defaultStyle) {
    clonedProperties[key] = (this as unknown as Record<string, unknown>)[key]
  }

  return new TextStyle(clonedProperties as TextStyleOptions)
}

/** 重置为默认值（触发 setter，styleID 相应累加） */
TextStyle.prototype.reset = function (this: TextStyle): void {
  Object.assign(this, defaultStyle)
}

/** 生成 canvas font 字符串（数字 fontSize 转 px，字体族逐个加引号） */
TextStyle.prototype.toFontString = function (this: TextStyle): string {
  const fontSizeString = typeof this.fontSize === 'number' ? this.fontSize + 'px' : this.fontSize

  // 清理 fontFamily：为每个字体名加引号以支持带空格的字体名
  let fontFamilies = this.fontFamily

  if (!Array.isArray(fontFamilies)) {
    fontFamilies = fontFamilies.split(',')
  }

  for (let i = fontFamilies.length - 1; i >= 0; i--) {
    let fontFamily = fontFamilies[i].trim()

    // 已带引号的不重复加引号
    if (!/([\"\'])[^\'\"]+\1/.test(fontFamily)) {
      fontFamily = '"' + fontFamily + '"'
    }
    fontFamilies[i] = fontFamily
  }

  return this.fontStyle + ' ' + this.fontVariant + ' ' + this.fontWeight + ' ' + fontSizeString + ' ' + fontFamilies.join(',')
}

// ---- 访问器（原型上不可枚举，与原版一致） ----

/** 简单比较 setter 的属性键（fontFamily 原版经 getter 比较，等价于直接比较 _fontFamily） */
const SIMPLE_KEYS = [
  'align', 'breakWords', 'dropShadow', 'dropShadowAlpha', 'dropShadowAngle',
  'dropShadowBlur', 'dropShadowDistance', 'fillGradientType', 'fontFamily',
  'fontSize', 'fontStyle', 'fontVariant', 'fontWeight', 'letterSpacing',
  'lineHeight', 'lineJoin', 'miterLimit', 'padding', 'strokeThickness',
  'textBaseline', 'trim', 'wordWrap', 'wordWrapWidth', 'leading',
]

for (const key of SIMPLE_KEYS) {
  const field = '_' + key

  Object.defineProperty(TextStyle.prototype, key, {
    enumerable: false,
    configurable: true,
    get(this: TextStyle): unknown {
      return (this as unknown as Record<string, unknown>)[field]
    },
    set(this: TextStyle, value: unknown) {
      const record = this as unknown as Record<string, unknown>

      if (record[field] !== value) {
        record[field] = value
        this.styleID++
      }
    },
  })
}

/** 颜色归一化 setter 的属性键 */
const COLOR_KEYS = ['fill', 'stroke', 'dropShadowColor']

for (const key of COLOR_KEYS) {
  const field = '_' + key

  Object.defineProperty(TextStyle.prototype, key, {
    enumerable: false,
    configurable: true,
    get(this: TextStyle): unknown {
      return (this as unknown as Record<string, unknown>)[field]
    },
    set(this: TextStyle, value: unknown) {
      const record = this as unknown as Record<string, unknown>
      const outputColor = getColor(value)

      if (record[field] !== outputColor) {
        record[field] = outputColor
        this.styleID++
      }
    },
  })
}

Object.defineProperty(TextStyle.prototype, 'fillGradientStops', {
  enumerable: false,
  configurable: true,
  get(this: TextStyle): number[] {
    return (this as unknown as Record<string, unknown>)._fillGradientStops as number[]
  },
  set(this: TextStyle, value: number[]) {
    const record = this as unknown as Record<string, unknown>

    if (!areArraysEqual(record._fillGradientStops as number[], value)) {
      record._fillGradientStops = value
      this.styleID++
    }
  },
})

// ---- 模块内辅助函数（对照 pixi.js 23994-24049 行） ----

/** 单色归一化：数字 → '#rrggbb'；'0x…' 字符串 → '#…' */
function getSingleColor(color: string | number): string | number {
  if (typeof color === 'number') {
    return hex2string(color)
  } else if (typeof color === 'string') {
    if (color.indexOf('0x') === 0) {
      color = color.replace('0x', '#')
    }
  }

  return color
}

/** 颜色归一化（数组就地转换并返回原引用，与原版一致） */
function getColor(color: unknown): unknown {
  if (!Array.isArray(color)) {
    return getSingleColor(color as string | number)
  } else {
    for (let i = 0; i < color.length; ++i) {
      color[i] = getSingleColor(color[i] as string | number)
    }

    return color
  }
}

/** 逐元素比较两个数组是否同值同序 */
function areArraysEqual(array1: unknown, array2: unknown): boolean {
  if (!Array.isArray(array1) || !Array.isArray(array2)) {
    return false
  }

  if (array1.length !== array2.length) {
    return false
  }

  for (let i = 0; i < array1.length; ++i) {
    if (array1[i] !== array2[i]) {
      return false
    }
  }

  return true
}