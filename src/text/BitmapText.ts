/**
 * PIXI.extras.BitmapText —— 位图字体文本（对照 pixi.js 30133-30672 行）
 *
 * Container 子类：每个字符是一个 Sprite（字形池复用）。
 * 语义要点：
 * - registerFont 解析 BMFont XML（info/common/char/kerning），按分辨率缩放；
 * - updateText 逐字符排版：kerning、换行、maxWidth 自动断行（回退到最后一个空格）、
 *   行对齐（left/center/right）、anchor 偏移；
 * - dirty 标记 + validate() 惰性重排；updateTransform/getLocalBounds 前先 validate；
 * - v4.5.4 中仅挂载于 extras 命名空间（不在 PIXI 顶层）。
 */
import { Container } from '../display/Container'
import type { Container as ContainerType } from '../display/Container'
import { Sprite } from '../display/Sprite'
import type { Sprite as SpriteType } from '../display/Sprite'
import { ObservablePoint, Point } from '../math'
import type { ObservablePoint as ObservablePointType, Point as PointType } from '../math'
import { Rectangle } from '../geometry/Rectangle'
import type { Rectangle as RectangleType } from '../geometry/Rectangle'
import { Texture } from '../textures/Texture'
import type { Texture as TextureType } from '../textures/Texture'
import { settings } from '../settings'
import { removeItems } from '../utils'

/** 字体描述对象形式 */
export interface BitmapFontDescriptor {
  name: string
  size: number | string
}

/** 构造样式参数 */
export interface BitmapTextStyle {
  font?: string | BitmapFontDescriptor
  align?: string
  tint?: number
}

/** 单个字形数据 */
export interface BitmapFontChar {
  xOffset: number
  yOffset: number
  xAdvance: number
  kerning: Record<number, number>
  texture: TextureType
}

/** registerFont 返回的字体数据 */
export interface BitmapFontData {
  font: string
  size: number
  lineHeight: number
  chars: Record<number, BitmapFontChar>
}

/** 内部字体状态（font getter 的返回值） */
export interface BitmapFontState {
  tint: number
  align: string
  name: string | null
  size: number
}

export interface BitmapText extends ContainerType {
  _textWidth: number
  _textHeight: number
  _glyphs: SpriteType[]
  _font: BitmapFontState
  _text: string
  _maxWidth: number
  _maxLineHeight: number
  _anchor: ObservablePointType
  dirty: boolean

  tint: number
  align: string
  anchor: ObservablePointType
  /** getter 返回内部状态对象；setter 接受 '24px FontName' / 'FontName' / {name,size} */
  font: BitmapFontState
  text: string
  maxWidth: number
  readonly textWidth: number
  readonly textHeight: number
  readonly maxLineHeight: number

  updateText(): void
  validate(): void
}

export interface BitmapTextConstructor {
  new (text: string, style?: BitmapTextStyle): BitmapText
  (text: string, style?: BitmapTextStyle): void
  prototype: BitmapText
  /** 已注册字体缓存 */
  fonts: Record<string, BitmapFontData>
  registerFont(xml: Document, texture: TextureType): BitmapFontData
}

export const BitmapText = function (this: BitmapText, text: string, style: BitmapTextStyle = {}) {
  Container.call(this)

  this._textWidth = 0
  this._textHeight = 0

  this._glyphs = []

  this._font = {
    tint: style.tint !== undefined ? style.tint : 0xFFFFFF,
    align: style.align || 'left',
    name: null,
    size: 0,
  }

  // 触发 font setter
  this.font = style.font as unknown as BitmapFontState

  this._text = text

  this._maxWidth = 0
  this._maxLineHeight = 0

  const self = this

  this._anchor = new ObservablePoint(function () {
    self.dirty = true
  }, this, 0, 0)

  this.dirty = false

  this.updateText()
} as BitmapTextConstructor

BitmapText.prototype = Object.create(Container.prototype)
BitmapText.prototype.constructor = BitmapText

/** 排版文本并更新字形精灵池 */
BitmapText.prototype.updateText = function (this: BitmapText): void {
  const data = BitmapText.fonts[this._font.name!]
  const scale = this._font.size / data.size
  const pos = new Point()
  const chars: Array<{ texture: TextureType; line: number; charCode: number; position: PointType }> = []
  const lineWidths: number[] = []

  let prevCharCode: number | null = null
  let lastLineWidth = 0
  let maxLineWidth = 0
  let line = 0
  let lastSpace = -1
  let lastSpaceWidth = 0
  let spacesRemoved = 0
  let maxLineHeight = 0

  for (let i = 0; i < this.text.length; i++) {
    const charCode = this.text.charCodeAt(i)

    if (/(\s)/.test(this.text.charAt(i))) {
      lastSpace = i
      lastSpaceWidth = lastLineWidth
    }

    if (/(?:\r\n|\r|\n)/.test(this.text.charAt(i))) {
      lineWidths.push(lastLineWidth)
      maxLineWidth = Math.max(maxLineWidth, lastLineWidth)
      line++

      pos.x = 0
      pos.y += data.lineHeight
      prevCharCode = null
      continue
    }

    if (lastSpace !== -1 && this._maxWidth > 0 && pos.x * scale > this._maxWidth) {
      removeItems(chars, lastSpace - spacesRemoved, i - lastSpace)
      i = lastSpace
      lastSpace = -1
      ++spacesRemoved

      lineWidths.push(lastSpaceWidth)
      maxLineWidth = Math.max(maxLineWidth, lastSpaceWidth)
      line++

      pos.x = 0
      pos.y += data.lineHeight
      prevCharCode = null
      continue
    }

    const charData = data.chars[charCode]

    if (!charData) {
      continue
    }

    if (prevCharCode && charData.kerning[prevCharCode]) {
      pos.x += charData.kerning[prevCharCode]
    }

    chars.push({
      texture: charData.texture,
      line,
      charCode,
      position: new Point(pos.x + charData.xOffset, pos.y + charData.yOffset),
    })
    lastLineWidth = pos.x + (charData.texture.width + charData.xOffset)
    pos.x += charData.xAdvance
    maxLineHeight = Math.max(maxLineHeight, charData.yOffset + charData.texture.height)
    prevCharCode = charCode
  }

  lineWidths.push(lastLineWidth)
  maxLineWidth = Math.max(maxLineWidth, lastLineWidth)

  const lineAlignOffsets: number[] = []

  for (let i = 0; i <= line; i++) {
    let alignOffset = 0

    if (this._font.align === 'right') {
      alignOffset = maxLineWidth - lineWidths[i]
    } else if (this._font.align === 'center') {
      alignOffset = (maxLineWidth - lineWidths[i]) / 2
    }

    lineAlignOffsets.push(alignOffset)
  }

  const lenChars = chars.length
  const tint = this.tint

  for (let i = 0; i < lenChars; i++) {
    let c = this._glyphs[i]

    if (c) {
      c.texture = chars[i].texture
    } else {
      c = new Sprite(chars[i].texture)
      this._glyphs.push(c)
    }

    c.position.x = (chars[i].position.x + lineAlignOffsets[chars[i].line]) * scale
    c.position.y = chars[i].position.y * scale
    c.scale.x = c.scale.y = scale
    c.tint = tint

    if (!c.parent) {
      this.addChild(c)
    }
  }

  // 移除多余字形
  for (let i = lenChars; i < this._glyphs.length; ++i) {
    this.removeChild(this._glyphs[i])
  }

  this._textWidth = maxLineWidth * scale
  this._textHeight = (pos.y + data.lineHeight) * scale

  // 应用 anchor 偏移
  if (this.anchor.x !== 0 || this.anchor.y !== 0) {
    for (let i = 0; i < lenChars; i++) {
      this._glyphs[i].x -= this._textWidth * this.anchor.x
      this._glyphs[i].y -= this._textHeight * this.anchor.y
    }
  }
  this._maxLineHeight = maxLineHeight * scale
}

/** 更新变换（先校验文本） */
BitmapText.prototype.updateTransform = function (this: BitmapText): void {
  this.validate()
  this.containerUpdateTransform()
}

/** 本地包围盒（先校验文本） */
BitmapText.prototype.getLocalBounds = function (this: BitmapText): RectangleType {
  this.validate()

  return Container.prototype.getLocalBounds.call(this)
}

/** 脏时重排文本 */
BitmapText.prototype.validate = function (this: BitmapText): void {
  if (this.dirty) {
    this.updateText()
    this.dirty = false
  }
}

/** 注册位图字体（BMFont XML + 字形图集纹理） */
BitmapText.registerFont = function (xml: Document, texture: TextureType): BitmapFontData {
  const data = { chars: {} } as BitmapFontData
  const info = xml.getElementsByTagName('info')[0]
  const common = xml.getElementsByTagName('common')[0]
  const res = texture.baseTexture.resolution || settings.RESOLUTION

  data.font = info.getAttribute('face')!
  data.size = parseInt(info.getAttribute('size')!, 10)
  data.lineHeight = parseInt(common.getAttribute('lineHeight')!, 10) / res
  data.chars = {}

  // 解析字形
  const letters = xml.getElementsByTagName('char')

  for (let i = 0; i < letters.length; i++) {
    const letter = letters[i]
    const charCode = parseInt(letter.getAttribute('id')!, 10)

    const textureRect = new Rectangle(
      parseInt(letter.getAttribute('x')!, 10) / res + texture.frame.x / res,
      parseInt(letter.getAttribute('y')!, 10) / res + texture.frame.y / res,
      parseInt(letter.getAttribute('width')!, 10) / res,
      parseInt(letter.getAttribute('height')!, 10) / res,
    )

    data.chars[charCode] = {
      xOffset: parseInt(letter.getAttribute('xoffset')!, 10) / res,
      yOffset: parseInt(letter.getAttribute('yoffset')!, 10) / res,
      xAdvance: parseInt(letter.getAttribute('xadvance')!, 10) / res,
      kerning: {},
      texture: new Texture(texture.baseTexture, textureRect),
    }
  }

  // 解析 kerning
  const kernings = xml.getElementsByTagName('kerning')

  for (let i = 0; i < kernings.length; i++) {
    const kerning = kernings[i]
    const first = parseInt(kerning.getAttribute('first')!, 10) / res
    const second = parseInt(kerning.getAttribute('second')!, 10) / res
    const amount = parseInt(kerning.getAttribute('amount')!, 10) / res

    if (data.chars[second]) {
      data.chars[second].kerning[first] = amount
    }
  }

  BitmapText.fonts[data.font] = data

  return data
}

// ---- 访问器 ----

Object.defineProperty(BitmapText.prototype, 'tint', {
  enumerable: true,
  configurable: true,
  get(this: BitmapText): number {
    return this._font.tint
  },
  set(this: BitmapText, value: number) {
    this._font.tint = typeof value === 'number' && value >= 0 ? value : 0xFFFFFF

    this.dirty = true
  },
})

Object.defineProperty(BitmapText.prototype, 'align', {
  enumerable: true,
  configurable: true,
  get(this: BitmapText): string {
    return this._font.align
  },
  set(this: BitmapText, value: string) {
    this._font.align = value || 'left'

    this.dirty = true
  },
})

Object.defineProperty(BitmapText.prototype, 'anchor', {
  enumerable: true,
  configurable: true,
  get(this: BitmapText): ObservablePointType {
    return this._anchor
  },
  set(this: BitmapText, value: ObservablePointType | number) {
    if (typeof value === 'number') {
      this._anchor.set(value)
    } else {
      this._anchor.copy(value)
    }
  },
})

Object.defineProperty(BitmapText.prototype, 'font', {
  enumerable: true,
  configurable: true,
  get(this: BitmapText): BitmapFontState {
    return this._font
  },
  set(this: BitmapText, value: string | BitmapFontDescriptor) {
    if (!value) {
      return
    }

    if (typeof value === 'string') {
      const parts = value.split(' ')

      this._font.name = parts.length === 1 ? parts[0] : parts.slice(1).join(' ')
      this._font.size = parts.length >= 2 ? parseInt(parts[0], 10) : BitmapText.fonts[this._font.name].size
    } else {
      this._font.name = value.name
      this._font.size = typeof value.size === 'number' ? value.size : parseInt(value.size, 10)
    }

    this.dirty = true
  },
})

Object.defineProperty(BitmapText.prototype, 'text', {
  enumerable: true,
  configurable: true,
  get(this: BitmapText): string {
    return this._text
  },
  set(this: BitmapText, value: string) {
    value = value.toString() || ' '
    if (this._text === value) {
      return
    }
    this._text = value
    this.dirty = true
  },
})

Object.defineProperty(BitmapText.prototype, 'maxWidth', {
  enumerable: true,
  configurable: true,
  get(this: BitmapText): number {
    return this._maxWidth
  },
  set(this: BitmapText, value: number) {
    if (this._maxWidth === value) {
      return
    }
    this._maxWidth = value
    this.dirty = true
  },
})

Object.defineProperty(BitmapText.prototype, 'maxLineHeight', {
  enumerable: true,
  configurable: true,
  get(this: BitmapText): number {
    this.validate()

    return this._maxLineHeight
  },
})

Object.defineProperty(BitmapText.prototype, 'textWidth', {
  enumerable: true,
  configurable: true,
  get(this: BitmapText): number {
    this.validate()

    return this._textWidth
  },
})

Object.defineProperty(BitmapText.prototype, 'textHeight', {
  enumerable: true,
  configurable: true,
  get(this: BitmapText): number {
    this.validate()

    return this._textHeight
  },
})

BitmapText.fonts = {}