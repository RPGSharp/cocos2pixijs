/**
 * PIXI.utils —— 通用工具（对照 pixi.js utils 模块，27411-27883 行）
 *
 * 注意：本模块以普通对象形式导出到 PIXI.utils（入口用展开赋值），
 * 保证插件可向 PIXI.utils 追加成员。
 */
import { DATA_URI, SVG_SIZE, URL_FILE_EXTENSION, VERSION } from '../const'
import { settings } from '../settings'
import { mapPremultipliedBlendModes } from './mapPremultipliedBlendModes'
import * as mixins from './mixins'

export { EventEmitter } from './EventEmitter'
export type { EventEmitter as EventEmitterType, EventEmitterConstructor } from './EventEmitter'
export { pluginTarget } from './pluginTarget'
export { isMobile } from './isMobile'
export type { IsMobile } from './isMobile'
export { mapPremultipliedBlendModes } from './mapPremultipliedBlendModes'
export { mapCanvasBlendModesToPixi } from './mapCanvasBlendModesToPixi'
export { mapWebGLDrawModesToPixi } from './mapWebGLDrawModesToPixi'
export { canUseNewCanvasBlendModes } from './canUseNewCanvasBlendModes'
export { maxRecommendedTextures } from './maxRecommendedTextures'
export { canUploadSameBuffer } from './canUploadSameBuffer'
export { CanvasTinter } from './CanvasTinter'
export * from './bit-twiddle'
export { mixins }

let nextUid = 0
let saidHello = false

/** 纹理缓存（Texture.fromImage 等使用） */
export const TextureCache: Record<string, unknown> = Object.create(null)

/** 基础纹理缓存 */
export const BaseTextureCache: Record<string, unknown> = Object.create(null)

/** 获取下一个唯一 id */
export function uid(): number {
  return ++nextUid
}

/** hex 颜色数 → [R,G,B]（0-1） */
export function hex2rgb(hex: number, out?: number[]): number[] {
  out = out || []

  out[0] = ((hex >> 16) & 0xff) / 255
  out[1] = ((hex >> 8) & 0xff) / 255
  out[2] = (hex & 0xff) / 255

  return out
}

/** hex 颜色数 → '#rrggbb' */
export function hex2string(hex: number): string {
  let s = hex.toString(16)

  s = '000000'.substr(0, 6 - s.length) + s

  return '#' + s
}

/** [R,G,B]（0-1）→ hex 颜色数 */
export function rgb2hex(rgb: number[]): number {
  return ((rgb[0] * 255) << 16) + ((rgb[1] * 255) << 8) + (rgb[2] * 255 | 0)
}

/** 从 url 的 retina 前缀（@2x）取分辨率 */
export function getResolutionOfUrl(url: string, defaultValue?: number): number {
  const resolution = settings.RETINA_PREFIX.exec(url)

  if (resolution) {
    return parseFloat(resolution[1])
  }

  return defaultValue !== undefined ? defaultValue : 1
}

/** 分解 data URI */
export function decomposeDataUri(dataUri: string):
  | { mediaType?: string; subType?: string; encoding?: string; data: string }
  | undefined {
  const dataUriMatch = DATA_URI.exec(dataUri)

  if (dataUriMatch) {
    return {
      mediaType: dataUriMatch[1] ? dataUriMatch[1].toLowerCase() : undefined,
      subType: dataUriMatch[2] ? dataUriMatch[2].toLowerCase() : undefined,
      encoding: dataUriMatch[3] ? dataUriMatch[3].toLowerCase() : undefined,
      data: dataUriMatch[4],
    }
  }

  return undefined
}

/** 取 url 扩展名（小写） */
export function getUrlFileExtension(url: string): string | undefined {
  const extension = URL_FILE_EXTENSION.exec(url)

  if (extension) {
    return extension[1].toLowerCase()
  }

  return undefined
}

/** 从 svg 字符串取尺寸 */
export function getSvgSize(svgString: string): Record<string, number> {
  const sizeMatch = SVG_SIZE.exec(svgString)
  const size: Record<string, number> = {}

  if (sizeMatch) {
    size[sizeMatch[1]] = Math.round(parseFloat(sizeMatch[3]))
    size[sizeMatch[5]] = Math.round(parseFloat(sizeMatch[7]))
  }

  return size
}

/** 跳过后续渲染器的 hello 信息 */
export function skipHello(): void {
  saidHello = true
}

/**
 * 打印版本与渲染器信息。
 * 与原版差异：不使用 chrome 样式化输出；尊重 PIXI.dontSayHello（MV 会设置）。
 */
export function sayHello(type: string): void {
  if (saidHello) {
    return
  }

  const ns = (globalThis as unknown as { PIXI?: { dontSayHello?: boolean } }).PIXI

  if (ns && ns.dontSayHello) {
    saidHello = true

    return
  }

  if (typeof window !== 'undefined' && window.console) {
    window.console.log('PixiJS ' + VERSION + ' - ' + type + ' - http://www.pixijs.com/')
  }

  saidHello = true
}

/** 检测 WebGL 支持（要求 stencil） */
export function isWebGLSupported(): boolean {
  const contextOptions = { stencil: true, failIfMajorPerformanceCaveat: true }

  try {
    if (typeof window === 'undefined' || !window.WebGLRenderingContext) {
      return false
    }

    const canvas = document.createElement('canvas')
    let gl = (canvas.getContext('webgl', contextOptions) ||
      canvas.getContext('experimental-webgl', contextOptions)) as WebGLRenderingContext | null

    const success = !!(gl && gl.getContextAttributes()!.stencil)

    if (gl) {
      const loseContext = gl.getExtension('WEBGL_lose_context')

      if (loseContext) {
        loseContext.loseContext()
      }
    }

    gl = null

    return success
  } catch {
    return false
  }
}

/** 符号函数 */
export function sign(n: number): number {
  if (n === 0) return 0

  return n < 0 ? -1 : 1
}

/** 销毁缓存中全部纹理 */
export function destroyTextureCache(): void {
  for (const key in TextureCache) {
    ;(TextureCache[key] as { destroy(): void }).destroy()
  }
  for (const key in BaseTextureCache) {
    ;(BaseTextureCache[key] as { destroy(): void }).destroy()
  }
}

/** 清空缓存（不销毁） */
export function clearTextureCache(): void {
  for (const key in TextureCache) {
    delete TextureCache[key]
  }
  for (const key in BaseTextureCache) {
    delete BaseTextureCache[key]
  }
}

/** 预乘混合模式映射表 [npm, pm] */
export const premultiplyBlendMode: number[][] = mapPremultipliedBlendModes()

/** 按纹理预乘状态修正混合模式 */
export function correctBlendMode(blendMode: number, premultiplied: boolean): number {
  return premultiplyBlendMode[premultiplied ? 1 : 0][blendMode]
}

/** 预乘 tint（整型 RGB × alpha） */
export function premultiplyTint(tint: number, alpha: number): number {
  if (alpha === 1.0) {
    return ((alpha * 255) << 24) + tint
  }
  if (alpha === 0.0) {
    return 0
  }
  let R = (tint >> 16) & 0xff
  let G = (tint >> 8) & 0xff
  let B = tint & 0xff

  R = (R * alpha + 0.5) | 0
  G = (G * alpha + 0.5) | 0
  B = (B * alpha + 0.5) | 0

  return ((alpha * 255) << 24) + (R << 16) + (G << 8) + B
}

/** rgb + alpha → vec4（默认预乘） */
export function premultiplyRgba(rgb: ArrayLike<number>, alpha: number, out?: Float32Array, premultiply?: boolean): Float32Array {
  out = out || new Float32Array(4)
  if (premultiply || premultiply === undefined) {
    out[0] = rgb[0] * alpha
    out[1] = rgb[1] * alpha
    out[2] = rgb[2] * alpha
  } else {
    out[0] = rgb[0]
    out[1] = rgb[1]
    out[2] = rgb[2]
  }
  out[3] = alpha

  return out
}

/** 整型 tint + alpha → vec4（默认预乘） */
export function premultiplyTintToRgba(tint: number, alpha: number, out?: Float32Array, premultiply?: boolean): Float32Array {
  out = out || new Float32Array(4)
  out[0] = ((tint >> 16) & 0xff) / 255.0
  out[1] = ((tint >> 8) & 0xff) / 255.0
  out[2] = (tint & 0xff) / 255.0
  if (premultiply || premultiply === undefined) {
    out[0] *= alpha
    out[1] *= alpha
    out[2] *= alpha
  }
  out[3] = alpha

  return out
}

/**
 * 从数组移除若干项（remove-array-items 移植，对照 pixi.js 4387-4404 行）
 */
export function removeItems<T>(arr: T[], startIdx: number, removeCount: number): void {
  const length = arr.length

  if (startIdx >= length || removeCount === 0) {
    return
  }

  removeCount = startIdx + removeCount > length ? length - startIdx : removeCount

  const len = length - removeCount

  for (let i = startIdx; i < len; ++i) {
    arr[i] = arr[i + removeCount]
  }

  arr.length = len
}

/**
 * 生成四边形索引（对照 pixi.js 27335-27353 行）
 */
export function createIndicesForQuads(size: number): Uint16Array {
  const totalIndices = size * 6

  const indices = new Uint16Array(totalIndices)

  for (let i = 0, j = 0; i < totalIndices; i += 6, j += 4) {
    indices[i + 0] = j + 0
    indices[i + 1] = j + 1
    indices[i + 2] = j + 2
    indices[i + 3] = j + 0
    indices[i + 4] = j + 2
    indices[i + 5] = j + 3
  }

  return indices
}

/**
 * 裁剪 canvas 透明边缘（对照 pixi.js 28092-28152 行）
 */
export function trimCanvas(canvas: HTMLCanvasElement): { height: number; width: number; data: ImageData } {
  let width = canvas.width
  let height = canvas.height

  const context = canvas.getContext('2d')!
  const imageData = context.getImageData(0, 0, width, height)
  const pixels = imageData.data
  const len = pixels.length

  const bound: { top: number | null; left: number | null; right: number | null; bottom: number | null } = {
    top: null,
    left: null,
    right: null,
    bottom: null,
  }

  for (let i = 0; i < len; i += 4) {
    if (pixels[i + 3] !== 0) {
      const x = (i / 4) % width
      const y = ~~(i / 4 / width)

      if (bound.top === null) {
        bound.top = y
      }

      if (bound.left === null) {
        bound.left = x
      } else if (x < bound.left) {
        bound.left = x
      }

      if (bound.right === null) {
        bound.right = x + 1
      } else if (bound.right < x) {
        bound.right = x + 1
      }

      if (bound.bottom === null) {
        bound.bottom = y
      } else if (bound.bottom < y) {
        bound.bottom = y
      }
    }
  }

  width = bound.right! - bound.left!
  height = bound.bottom! - bound.top! + 1

  const data = context.getImageData(bound.left!, bound.top!, width, height)

  return { height, width, data }
}