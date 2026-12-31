/**
 * PIXI.Text —— 文本对象（对照 pixi.js 22377-22961 行）
 *
 * Sprite 子类：把文本绘制到私有 canvas，再作为纹理渲染。
 * 语义要点：
 * - localStyleID 与 style.styleID 比对驱动脏标记；text/style setter 置 dirty；
 * - updateText 先画 dropShadow 再画正文；letterSpacing 非 0 时逐字绘制；
 * - fill 为数组时 _generateFillStyle 生成线性渐变（垂直渐变按行重复）；
 * - updateTexture 同步 baseTexture/trim/orig 尺寸并 emit('update')；
 * - width/height 读写前先 updateText(true)；
 * - destroy 默认销毁纹理与基础纹理（与 Sprite 不同）。
 */
import { TEXT_GRADIENT } from '../const'
import { Sprite } from '../display/Sprite'
import type { Sprite as SpriteType } from '../display/Sprite'
import type { DestroyOptions } from '../display/Container'
import { Rectangle } from '../geometry/Rectangle'
import type { Rectangle as RectangleType } from '../geometry/Rectangle'
import { Texture } from '../textures/Texture'
import { settings } from '../settings'
import { sign, trimCanvas } from '../utils'
import { TextStyle } from './TextStyle'
import type { TextStyle as TextStyleType, TextStyleOptions } from './TextStyle'
import { TextMetrics } from './TextMetrics'
import type { CanvasRendererLike, WebGLRendererLike } from '../renderers/RendererLike'

const defaultDestroyOptions = {
  texture: true,
  children: false,
  baseTexture: true,
}

export interface Text extends SpriteType {
  /** 绘制文本的 canvas */
  canvas: HTMLCanvasElement
  /** 绘制文本的 2d 上下文 */
  context: CanvasRenderingContext2D
  /** canvas 分辨率（渲染器自动同步） */
  resolution: number
  dirty: boolean
  _text: string
  _style: TextStyleType
  _styleListener: (() => void) | null
  _font: string
  localStyleID: number

  style: TextStyleType
  text: string

  updateText(respectDirty: boolean): void
  drawLetterSpacing(text: string, x: number, y: number, isStroke?: boolean): void
  updateTexture(): void
  _onStyleChange(): void
  _generateFillStyle(style: TextStyleType, lines: string[]): string | number | CanvasGradient | CanvasPattern
}

export interface TextConstructor {
  new (text?: string, style?: TextStyleType | TextStyleOptions, canvas?: HTMLCanvasElement): Text
  (text?: string, style?: TextStyleType | TextStyleOptions, canvas?: HTMLCanvasElement): void
  prototype: Text
}

export const Text = function (
  this: Text,
  text?: string,
  style?: TextStyleType | TextStyleOptions,
  canvas?: HTMLCanvasElement,
) {
  canvas = canvas || document.createElement('canvas')

  canvas.width = 3
  canvas.height = 3

  const texture = Texture.fromCanvas(canvas, settings.SCALE_MODE, 'text')

  texture.orig = new Rectangle()
  texture.trim = new Rectangle()

  // 基础纹理已自动入缓存，这里把纹理本身也入缓存
  Sprite.call(this, texture)

  Texture.addToCache(this._texture, this._texture.baseTexture.textureCacheIds![0])

  this.canvas = canvas
  this.context = canvas.getContext('2d')!

  this.resolution = settings.RESOLUTION

  this._text = null as unknown as string
  this._style = null as unknown as TextStyleType
  this._styleListener = null
  this._font = ''

  this.text = text as string
  this.style = style as TextStyleType

  this.localStyleID = -1
} as TextConstructor

Text.prototype = Object.create(Sprite.prototype)
Text.prototype.constructor = Text

/** 渲染文本并按需更新 */
Text.prototype.updateText = function (this: Text, respectDirty: boolean): void {
  const style = this._style

  // 检查样式是否变化
  if (this.localStyleID !== style.styleID) {
    this.dirty = true
    this.localStyleID = style.styleID
  }

  if (!this.dirty && respectDirty) {
    return
  }

  this._font = this._style.toFontString()

  const context = this.context
  const measured = TextMetrics.measureText(this._text, this._style, this._style.wordWrap, this.canvas)
  const width = measured.width
  const height = measured.height
  const lines = measured.lines
  const lineHeight = measured.lineHeight
  const lineWidths = measured.lineWidths
  const maxLineWidth = measured.maxLineWidth
  const fontProperties = measured.fontProperties

  this.canvas.width = Math.ceil((width + style.padding * 2) * this.resolution)
  this.canvas.height = Math.ceil((height + style.padding * 2) * this.resolution)

  context.scale(this.resolution, this.resolution)

  context.clearRect(0, 0, this.canvas.width, this.canvas.height)

  context.font = this._font
  context.strokeStyle = style.stroke as string
  context.lineWidth = style.strokeThickness
  context.textBaseline = style.textBaseline as CanvasTextBaseline
  context.lineJoin = style.lineJoin as CanvasLineJoin
  context.miterLimit = style.miterLimit

  let linePositionX: number
  let linePositionY: number

  if (style.dropShadow) {
    context.fillStyle = style.dropShadowColor as string
    context.globalAlpha = style.dropShadowAlpha
    context.shadowBlur = style.dropShadowBlur

    if (style.dropShadowBlur > 0) {
      context.shadowColor = style.dropShadowColor as string
    }

    const xShadowOffset = Math.cos(style.dropShadowAngle) * style.dropShadowDistance
    const yShadowOffset = Math.sin(style.dropShadowAngle) * style.dropShadowDistance

    for (let i = 0; i < lines.length; i++) {
      linePositionX = style.strokeThickness / 2
      linePositionY = style.strokeThickness / 2 + i * lineHeight + fontProperties.ascent

      if (style.align === 'right') {
        linePositionX += maxLineWidth - lineWidths[i]
      } else if (style.align === 'center') {
        linePositionX += (maxLineWidth - lineWidths[i]) / 2
      }

      if (style.fill) {
        this.drawLetterSpacing(lines[i], linePositionX + xShadowOffset + style.padding, linePositionY + yShadowOffset + style.padding)

        if (style.stroke && style.strokeThickness) {
          context.strokeStyle = style.dropShadowColor as string
          this.drawLetterSpacing(lines[i], linePositionX + xShadowOffset + style.padding, linePositionY + yShadowOffset + style.padding, true)
          context.strokeStyle = style.stroke as string
        }
      }
    }
  }

  // 复位阴影模糊与透明度，准备绘制正文
  context.shadowBlur = 0
  context.globalAlpha = 1

  // 设置正文填充样式
  context.fillStyle = this._generateFillStyle(style, lines) as string

  // 逐行绘制
  for (let i = 0; i < lines.length; i++) {
    linePositionX = style.strokeThickness / 2
    linePositionY = style.strokeThickness / 2 + i * lineHeight + fontProperties.ascent

    if (style.align === 'right') {
      linePositionX += maxLineWidth - lineWidths[i]
    } else if (style.align === 'center') {
      linePositionX += (maxLineWidth - lineWidths[i]) / 2
    }

    if (style.stroke && style.strokeThickness) {
      this.drawLetterSpacing(lines[i], linePositionX + style.padding, linePositionY + style.padding, true)
    }

    if (style.fill) {
      this.drawLetterSpacing(lines[i], linePositionX + style.padding, linePositionY + style.padding)
    }
  }

  this.updateTexture()
}

/** 按字距绘制文本（letterSpacing 为 0 时整行绘制） */
Text.prototype.drawLetterSpacing = function (this: Text, text: string, x: number, y: number, isStroke = false): void {
  const style = this._style

  const letterSpacing = style.letterSpacing

  if (letterSpacing === 0) {
    if (isStroke) {
      this.context.strokeText(text, x, y)
    } else {
      this.context.fillText(text, x, y)
    }

    return
  }

  const characters = text.split('')
  let currentPosition = x
  let index = 0
  let current = ''

  while (index < text.length) {
    current = characters[index++]
    if (isStroke) {
      this.context.strokeText(current, currentPosition, y)
    } else {
      this.context.fillText(current, currentPosition, y)
    }
    currentPosition += this.context.measureText(current).width + letterSpacing
  }
}

/** 按 canvas 尺寸更新纹理 */
Text.prototype.updateTexture = function (this: Text): void {
  const canvas = this.canvas

  if (this._style.trim) {
    const trimmed = trimCanvas(canvas)

    canvas.width = trimmed.width
    canvas.height = trimmed.height
    this.context.putImageData(trimmed.data, 0, 0)
  }

  const texture = this._texture
  const style = this._style
  const padding = style.trim ? 0 : style.padding
  const baseTexture = texture.baseTexture

  baseTexture.hasLoaded = true
  baseTexture.resolution = this.resolution

  baseTexture.realWidth = canvas.width
  baseTexture.realHeight = canvas.height
  baseTexture.width = canvas.width / this.resolution
  baseTexture.height = canvas.height / this.resolution

  texture.trim!.width = texture._frame.width = canvas.width / this.resolution
  texture.trim!.height = texture._frame.height = canvas.height / this.resolution
  texture.trim!.x = -padding
  texture.trim!.y = -padding

  texture.orig.width = texture._frame.width - padding * 2
  texture.orig.height = texture._frame.height - padding * 2

  // 触发 Sprite 的纹理更新回调（外部设置过宽高时保持缩放）
  this._onTextureUpdate()

  baseTexture.emit('update', baseTexture)

  this.dirty = false
}

/** WebGL 渲染入口 */
Text.prototype.renderWebGL = function (this: Text, renderer: WebGLRendererLike & { resolution: number }): void {
  if (this.resolution !== renderer.resolution) {
    this.resolution = renderer.resolution
    this.dirty = true
  }

  this.updateText(true)

  Sprite.prototype.renderWebGL.call(this, renderer)
}

/** Canvas 渲染入口 */
Text.prototype._renderCanvas = function (this: Text, renderer: CanvasRendererLike & { resolution: number }): void {
  if (this.resolution !== renderer.resolution) {
    this.resolution = renderer.resolution
    this.dirty = true
  }

  this.updateText(true)

  Sprite.prototype._renderCanvas.call(this, renderer)
}

/** 本地包围盒（先更新文本） */
Text.prototype.getLocalBounds = function (this: Text, rect?: RectangleType): RectangleType {
  this.updateText(true)

  return Sprite.prototype.getLocalBounds.call(this, rect)
}

/** 计算包围盒（先更新文本） */
Text.prototype._calculateBounds = function (this: Text): void {
  this.updateText(true)
  this.calculateVertices()
  // 本帧已计算过则直接复用
  this._bounds.addQuad(this.vertexData)
}

/** TextStyle 变化回调 */
Text.prototype._onStyleChange = function (this: Text): void {
  this.dirty = true
}

/** 生成填充样式：fill 为数组时生成线性渐变 */
Text.prototype._generateFillStyle = function (
  this: Text,
  style: TextStyleType,
  lines: string[],
): string | number | CanvasGradient | CanvasPattern {
  if (!Array.isArray(style.fill)) {
    return style.fill
  }

  // cocoon canvas+ 无法生成纹理，退回首色
  if (typeof navigator !== 'undefined' && (navigator as unknown as { isCocoonJS?: boolean }).isCocoonJS) {
    return style.fill[0]
  }

  // 渐变按数组长度均分：['#FF0000','#00FF00','#0000FF'] → 0.25/0.5/0.75
  let gradient: CanvasGradient
  let totalIterations: number
  let currentIteration: number
  let stop: number

  const width = this.canvas.width / this.resolution
  const height = this.canvas.height / this.resolution

  // 复制样式设置以便后续操作
  const fill = style.fill.slice()
  const fillGradientStops = style.fillGradientStops.slice()

  // 均分填充色：4 色数组 → 0.25/0.5/0.75
  if (!fillGradientStops.length) {
    const lengthPlus1 = fill.length + 1

    for (let i = 1; i < lengthPlus1; ++i) {
      fillGradientStops.push(i / lengthPlus1)
    }
  }

  // 在 0 处硬定义首色、1 处硬定义末色，
  // 避免上一行末尾渐变渗到本行顶部
  fill.unshift(style.fill[0])
  fillGradientStops.unshift(0)

  fill.push(style.fill[style.fill.length - 1])
  fillGradientStops.push(1)

  if (style.fillGradientType === TEXT_GRADIENT.LINEAR_VERTICAL) {
    // 从画布顶部中央到底部中央
    gradient = this.context.createLinearGradient(width / 2, 0, width / 2, height)

    // 重复渐变使每行文本获得相同的垂直渐变效果
    totalIterations = (fill.length + 1) * lines.length
    currentIteration = 0
    for (let i = 0; i < lines.length; i++) {
      currentIteration += 1
      for (let j = 0; j < fill.length; j++) {
        if (typeof fillGradientStops[j] === 'number') {
          stop = fillGradientStops[j] / lines.length + i / lines.length
        } else {
          stop = currentIteration / totalIterations
        }
        gradient.addColorStop(stop, fill[j] as string)
        currentIteration++
      }
    }
  } else {
    // 从画布左侧中央到右侧中央
    gradient = this.context.createLinearGradient(0, height / 2, width, height / 2)

    // 水平渐变与行数无关，直接均分
    totalIterations = fill.length + 1
    currentIteration = 1

    for (let i = 0; i < fill.length; i++) {
      if (typeof fillGradientStops[i] === 'number') {
        stop = fillGradientStops[i]
      } else {
        stop = currentIteration / totalIterations
      }
      gradient.addColorStop(stop, fill[i] as string)
      currentIteration++
    }
  }

  return gradient
}

/** 销毁（默认连同纹理/基础纹理一起销毁） */
Text.prototype.destroy = function (this: Text, options?: DestroyOptions | boolean): void {
  if (typeof options === 'boolean') {
    options = { children: options }
  }

  options = Object.assign({}, defaultDestroyOptions, options)

  Sprite.prototype.destroy.call(this, options)

  // 释放 context 与 canvas，避免滞留内存
  this.context = null as unknown as CanvasRenderingContext2D
  this.canvas = null as unknown as HTMLCanvasElement

  this._style = null as unknown as TextStyleType
}

// ---- 访问器 ----

Object.defineProperty(Text.prototype, 'width', {
  enumerable: true,
  configurable: true,
  get(this: Text): number {
    this.updateText(true)

    return Math.abs(this.scale.x) * this._texture.orig.width
  },
  set(this: Text, value: number) {
    this.updateText(true)

    const s = sign(this.scale.x) || 1

    this.scale.x = s * value / this._texture.orig.width
    this._width = value
  },
})

Object.defineProperty(Text.prototype, 'height', {
  enumerable: true,
  configurable: true,
  get(this: Text): number {
    this.updateText(true)

    return Math.abs(this.scale.y) * this._texture.orig.height
  },
  set(this: Text, value: number) {
    this.updateText(true)

    const s = sign(this.scale.y) || 1

    this.scale.y = s * value / this._texture.orig.height
    this._height = value
  },
})

Object.defineProperty(Text.prototype, 'style', {
  enumerable: true,
  configurable: true,
  get(this: Text): TextStyleType {
    return this._style
  },
  set(this: Text, style: TextStyleType | TextStyleOptions) {
    style = style || {}

    if (style instanceof TextStyle) {
      this._style = style
    } else {
      this._style = new TextStyle(style)
    }

    this.localStyleID = -1
    this.dirty = true
  },
})

Object.defineProperty(Text.prototype, 'text', {
  enumerable: true,
  configurable: true,
  get(this: Text): string {
    return this._text
  },
  set(this: Text, text: string) {
    text = String(text === '' || text === null || text === undefined ? ' ' : text)

    if (this._text === text) {
      return
    }
    this._text = text
    this.dirty = true
  },
})