/**
 * PIXI.TextMetrics —— 文本测量（对照 pixi.js 22978-23265 行）
 *
 * 语义要点：
 * - measureText：行宽 = measureText(line).width + (line.length - 1) * letterSpacing；
 *   总宽另加 strokeThickness 与 dropShadowDistance；
 *   lineHeight = style.lineHeight || fontProperties.fontSize + strokeThickness；
 *   高度计入 leading，返回的 lineHeight 为 lineHeight + leading；
 * - wordWrap：贪心断行，breakWords 时按字符拆分（characterCache 缓存字宽）；
 * - measureFont：'|MÉq' 红底像素扫描求 ascent/descent，结果按 font 字符串缓存。
 *
 * 与原版差异：原版在模块加载时创建测量 canvas；此处改为首次访问时懒创建，
 * 使无 DOM 环境（bun 单测）可以安全导入本模块。
 */
import type { TextStyle as TextStyleType } from './TextStyle'

/** measureFont 返回的字体度量 */
export interface FontMetrics {
  ascent: number
  descent: number
  fontSize: number
}

export interface TextMetrics {
  text: string
  style: TextStyleType
  width: number
  height: number
  lines: string[]
  lineWidths: number[]
  lineHeight: number
  maxLineWidth: number
  fontProperties: FontMetrics
}

export interface TextMetricsConstructor {
  new (
    text: string,
    style: TextStyleType,
    width: number,
    height: number,
    lines: string[],
    lineWidths: number[],
    lineHeight: number,
    maxLineWidth: number,
    fontProperties: FontMetrics,
  ): TextMetrics
  (
    text: string,
    style: TextStyleType,
    width: number,
    height: number,
    lines: string[],
    lineWidths: number[],
    lineHeight: number,
    maxLineWidth: number,
    fontProperties: FontMetrics,
  ): void
  prototype: TextMetrics
  measureText(text: string, style: TextStyleType, wordWrap?: boolean, canvas?: HTMLCanvasElement): TextMetrics
  wordWrap(text: string, style: TextStyleType, canvas?: HTMLCanvasElement): string
  measureFont(font: string): FontMetrics
  /** 测量用共享 canvas（懒创建） */
  _canvas: HTMLCanvasElement
  /** 测量用共享 2d 上下文（懒创建） */
  _context: CanvasRenderingContext2D
  /** 字体度量缓存 */
  _fonts: Record<string, FontMetrics>
}

export const TextMetrics = function (
  this: TextMetrics,
  text: string,
  style: TextStyleType,
  width: number,
  height: number,
  lines: string[],
  lineWidths: number[],
  lineHeight: number,
  maxLineWidth: number,
  fontProperties: FontMetrics,
) {
  this.text = text
  this.style = style
  this.width = width
  this.height = height
  this.lines = lines
  this.lineWidths = lineWidths
  this.lineHeight = lineHeight
  this.maxLineWidth = maxLineWidth
  this.fontProperties = fontProperties
} as TextMetricsConstructor

/** 测量文本（可选覆盖 wordWrap / 指定测量 canvas） */
TextMetrics.measureText = function (
  text: string,
  style: TextStyleType,
  wordWrap?: boolean,
  canvas: HTMLCanvasElement = TextMetrics._canvas,
): TextMetrics {
  wordWrap = wordWrap || style.wordWrap
  const font = style.toFontString()
  const fontProperties = TextMetrics.measureFont(font)
  const context = canvas.getContext('2d')!

  context.font = font

  const outputText = wordWrap ? TextMetrics.wordWrap(text, style, canvas) : text
  const lines = outputText.split(/(?:\r\n|\r|\n)/)
  const lineWidths = new Array<number>(lines.length)
  let maxLineWidth = 0

  for (let i = 0; i < lines.length; i++) {
    const lineWidth = context.measureText(lines[i]).width + (lines[i].length - 1) * style.letterSpacing

    lineWidths[i] = lineWidth
    maxLineWidth = Math.max(maxLineWidth, lineWidth)
  }
  let width = maxLineWidth + style.strokeThickness

  if (style.dropShadow) {
    width += style.dropShadowDistance
  }

  const lineHeight = style.lineHeight || fontProperties.fontSize + style.strokeThickness
  let height = Math.max(lineHeight, fontProperties.fontSize + style.strokeThickness) + (lines.length - 1) * (lineHeight + style.leading)

  if (style.dropShadow) {
    height += style.dropShadowDistance
  }

  return new TextMetrics(text, style, width, height, lines, lineWidths, lineHeight + style.leading, maxLineWidth, fontProperties)
}

/** 贪心断行：按空格拆词，超宽换行；breakWords 时按字符拆分 */
TextMetrics.wordWrap = function (
  text: string,
  style: TextStyleType,
  canvas: HTMLCanvasElement = TextMetrics._canvas,
): string {
  const context = canvas.getContext('2d')!

  let result = ''
  const lines = text.split('\n')
  const wordWrapWidth = style.wordWrapWidth
  const characterCache: Record<string, number> = {}

  for (let i = 0; i < lines.length; i++) {
    let spaceLeft = wordWrapWidth
    const words = lines[i].split(' ')

    for (let j = 0; j < words.length; j++) {
      const wordWidth = context.measureText(words[j]).width

      if (style.breakWords && wordWidth > wordWrapWidth) {
        // 词内断行
        const characters = words[j].split('')

        for (let c = 0; c < characters.length; c++) {
          const character = characters[c]
          let characterWidth = characterCache[character]

          if (characterWidth === undefined) {
            characterWidth = context.measureText(character).width
            characterCache[character] = characterWidth
          }

          if (characterWidth > spaceLeft) {
            result += '\n' + character
            spaceLeft = wordWrapWidth - characterWidth
          } else {
            if (c === 0) {
              result += ' '
            }

            result += character
            spaceLeft -= characterWidth
          }
        }
      } else {
        const wordWidthWithSpace = wordWidth + context.measureText(' ').width

        if (j === 0 || wordWidthWithSpace > spaceLeft) {
          // 行首词超宽时不输出换行
          if (j > 0) {
            result += '\n'
          }
          result += words[j]
          spaceLeft = wordWrapWidth - wordWidth
        } else {
          spaceLeft -= wordWidthWithSpace
          result += ' ' + words[j]
        }
      }
    }

    if (i < lines.length - 1) {
      result += '\n'
    }
  }

  return result
}

/** 像素扫描法测量字体 ascent/descent/fontSize（按 font 字符串缓存） */
TextMetrics.measureFont = function (font: string): FontMetrics {
  // 用于资源准备阶段，避免重复计算
  if (TextMetrics._fonts[font]) {
    return TextMetrics._fonts[font]
  }

  const properties = {} as FontMetrics

  const canvas = TextMetrics._canvas
  const context = TextMetrics._context

  context.font = font

  const width = Math.ceil(context.measureText('|MÉq').width)
  let baseline = Math.ceil(context.measureText('M').width)
  const height = 2 * baseline

  baseline = baseline * 1.4 | 0

  canvas.width = width
  canvas.height = height

  context.fillStyle = '#f00'
  context.fillRect(0, 0, width, height)

  context.font = font

  context.textBaseline = 'alphabetic'
  context.fillStyle = '#000'
  context.fillText('|MÉq', 0, baseline)

  const imagedata = context.getImageData(0, 0, width, height).data
  const pixels = imagedata.length
  const line = width * 4

  let i = 0
  let idx = 0
  let stop = false

  // ascent：自顶向下扫描，直到出现非红像素
  for (i = 0; i < baseline; ++i) {
    for (let j = 0; j < line; j += 4) {
      if (imagedata[idx + j] !== 255) {
        stop = true
        break
      }
    }
    if (!stop) {
      idx += line
    } else {
      break
    }
  }

  properties.ascent = baseline - i

  idx = pixels - line
  stop = false

  // descent：自底向上扫描，直到出现非红像素
  for (i = height; i > baseline; --i) {
    for (let j = 0; j < line; j += 4) {
      if (imagedata[idx + j] !== 255) {
        stop = true
        break
      }
    }

    if (!stop) {
      idx -= line
    } else {
      break
    }
  }

  properties.descent = i - baseline
  properties.fontSize = properties.ascent + properties.descent

  TextMetrics._fonts[font] = properties

  return properties
}

// ---- 静态缓存（懒初始化，见文件头说明） ----

let sharedCanvas: HTMLCanvasElement | null = null
let sharedContext: CanvasRenderingContext2D | null = null

Object.defineProperty(TextMetrics, '_canvas', {
  enumerable: true,
  configurable: true,
  get(): HTMLCanvasElement {
    if (!sharedCanvas) {
      sharedCanvas = document.createElement('canvas')
      sharedCanvas.width = sharedCanvas.height = 10
    }

    return sharedCanvas
  },
  set(value: HTMLCanvasElement) {
    sharedCanvas = value
    sharedContext = null
  },
})

Object.defineProperty(TextMetrics, '_context', {
  enumerable: true,
  configurable: true,
  get(): CanvasRenderingContext2D {
    if (!sharedContext) {
      sharedContext = TextMetrics._canvas.getContext('2d')!
    }

    return sharedContext
  },
  set(value: CanvasRenderingContext2D) {
    sharedContext = value
  },
})

TextMetrics._fonts = {}