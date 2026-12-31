/**
 * PIXI.CanvasTinter —— Canvas 染色（对照 pixi.js 21420-21638 行）
 *
 * MV 的 Sprite 自行染色（_createTinter），但原版 CanvasSpriteRenderer 的
 * tint 路径与部分插件依赖本模块，故忠实移植。
 * 纹理参数用结构化类型，避免与 textures 模块循环依赖。
 */
import type { Rectangle as RectangleType } from '../geometry/Rectangle'
import { hex2rgb, rgb2hex } from './index'

/** 可染色纹理的最小结构 */
export interface TintableTexture {
  _frame: RectangleType
  _updateID: number
  tintCache?: Record<string, TintCanvas | HTMLImageElement>
  baseTexture: { resolution: number; source: CanvasImageSource | null }
}

/** 带 tintId 标记的 canvas */
export type TintCanvas = HTMLCanvasElement & { tintId?: number }

/** 染色方法签名 */
export type TintMethod = (texture: TintableTexture, color: number, canvas: TintCanvas) => void

function colorToHex(color: number): string {
  return '#' + ('00000' + (color | 0).toString(16)).substr(-6)
}

export const CanvasTinter = {
  /** 共享 canvas（可被外部置 null 释放引用） */
  canvas: null as TintCanvas | null,

  /**
   * 获取染色后的纹理 canvas（带缓存，tintId 与纹理 _updateID 对齐）
   */
  getTintedTexture(sprite: { _texture: TintableTexture }, color: number): TintCanvas | HTMLImageElement {
    const texture = sprite._texture

    color = CanvasTinter.roundColor(color)

    const stringColor = colorToHex(color)

    texture.tintCache = texture.tintCache || {}

    const cachedTexture = texture.tintCache[stringColor]

    let canvas: TintCanvas

    if (cachedTexture) {
      if ((cachedTexture as TintCanvas).tintId === texture._updateID) {
        return cachedTexture
      }

      canvas = cachedTexture as TintCanvas
    } else {
      canvas = CanvasTinter.canvas || (document.createElement('canvas') as TintCanvas)
    }

    CanvasTinter.tintMethod(texture, color, canvas)

    canvas.tintId = texture._updateID

    if (CanvasTinter.convertTintToImage) {
      const tintImage = new Image()

      tintImage.src = canvas.toDataURL()

      texture.tintCache[stringColor] = tintImage
    } else {
      texture.tintCache[stringColor] = canvas
      // 不转 image 时释放共享 canvas 引用
      CanvasTinter.canvas = null
    }

    return canvas
  },

  /** multiply 混合染色 */
  tintWithMultiply(texture: TintableTexture, color: number, canvas: TintCanvas): void {
    const context = canvas.getContext('2d')!
    const source = texture.baseTexture.source as CanvasImageSource
    const crop = texture._frame.clone()
    const resolution = texture.baseTexture.resolution

    crop.x *= resolution
    crop.y *= resolution
    crop.width *= resolution
    crop.height *= resolution

    canvas.width = Math.ceil(crop.width)
    canvas.height = Math.ceil(crop.height)

    context.save()
    context.fillStyle = colorToHex(color)

    context.fillRect(0, 0, crop.width, crop.height)

    context.globalCompositeOperation = 'multiply'

    context.drawImage(source, crop.x, crop.y, crop.width, crop.height, 0, 0, crop.width, crop.height)

    context.globalCompositeOperation = 'destination-atop'

    context.drawImage(source, crop.x, crop.y, crop.width, crop.height, 0, 0, crop.width, crop.height)
    context.restore()
  },

  /** overlay 混合染色 */
  tintWithOverlay(texture: TintableTexture, color: number, canvas: TintCanvas): void {
    const context = canvas.getContext('2d')!
    const source = texture.baseTexture.source as CanvasImageSource
    const crop = texture._frame.clone()
    const resolution = texture.baseTexture.resolution

    crop.x *= resolution
    crop.y *= resolution
    crop.width *= resolution
    crop.height *= resolution

    canvas.width = Math.ceil(crop.width)
    canvas.height = Math.ceil(crop.height)

    context.save()
    context.globalCompositeOperation = 'copy'
    context.fillStyle = colorToHex(color)
    context.fillRect(0, 0, crop.width, crop.height)

    context.globalCompositeOperation = 'destination-atop'
    context.drawImage(source, crop.x, crop.y, crop.width, crop.height, 0, 0, crop.width, crop.height)

    context.restore()
  },

  /** 逐像素染色 */
  tintWithPerPixel(texture: TintableTexture, color: number, canvas: TintCanvas): void {
    const context = canvas.getContext('2d')!
    const source = texture.baseTexture.source as CanvasImageSource
    const crop = texture._frame.clone()
    const resolution = texture.baseTexture.resolution

    crop.x *= resolution
    crop.y *= resolution
    crop.width *= resolution
    crop.height *= resolution

    canvas.width = Math.ceil(crop.width)
    canvas.height = Math.ceil(crop.height)

    context.save()
    context.globalCompositeOperation = 'copy'
    context.drawImage(source, crop.x, crop.y, crop.width, crop.height, 0, 0, crop.width, crop.height)
    context.restore()

    const rgbValues = hex2rgb(color)
    const r = rgbValues[0]
    const g = rgbValues[1]
    const b = rgbValues[2]

    const pixelData = context.getImageData(0, 0, crop.width, crop.height)

    const pixels = pixelData.data

    for (let i = 0; i < pixels.length; i += 4) {
      pixels[i + 0] *= r
      pixels[i + 1] *= g
      pixels[i + 2] *= b
    }

    context.putImageData(pixelData, 0, 0)
  },

  /** 按缓存步长圆整颜色 */
  roundColor(color: number): number {
    const step = CanvasTinter.cacheStepsPerColorChannel

    const rgbValues = hex2rgb(color)

    rgbValues[0] = Math.min(255, (rgbValues[0] / step) * step)
    rgbValues[1] = Math.min(255, (rgbValues[1] / step) * step)
    rgbValues[2] = Math.min(255, (rgbValues[2] / step) * step)

    return rgb2hex(rgbValues)
  },

  /** 每通道颜色缓存步长 */
  cacheStepsPerColorChannel: 8,

  /** 是否将染色结果转为 image */
  convertTintToImage: false,

  /** 是否支持 multiply（canUseNewCanvasBlendModes） */
  canUseMultiply: false,

  /** 当前染色方法（初始化时按 canUseMultiply 选择） */
  tintMethod: null as unknown as TintMethod,
}

// 初始化：按浏览器能力选择染色方法（与原版一致）
import { canUseNewCanvasBlendModes } from './canUseNewCanvasBlendModes'

CanvasTinter.canUseMultiply = canUseNewCanvasBlendModes()
CanvasTinter.tintMethod = CanvasTinter.canUseMultiply ? CanvasTinter.tintWithMultiply : CanvasTinter.tintWithPerPixel