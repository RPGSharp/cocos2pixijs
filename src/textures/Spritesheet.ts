/**
 * PIXI.Spritesheet —— 图集解析（对照 pixi.js 25233-25472 行）
 *
 * 关键语义：
 * - 分辨率优先取 URL retina 前缀（@2x），否则 meta.scale（parseFloat），默认 1；
 *   非 1 时回写 baseTexture.resolution 并 update()；
 * - rotated 帧宽高互换（rotate=2）；trimmed 帧生成 trim 矩形；
 * - 每帧登记到 Texture.addToCache（fromFrame 可用）；
 * - 帧数 > BATCH_SIZE(1000) 时 setTimeout 分批，避免单任务创建过多纹理。
 */
import { Rectangle } from '../geometry/Rectangle'
import { Texture } from './Texture'
import type { Texture as TextureType } from './Texture'
import type { BaseTexture as BaseTextureType } from './BaseTexture'
import { getResolutionOfUrl } from '../utils'

/** 单帧 JSON 数据（TexturePacker 通用格式） */
export interface SpritesheetFrameData {
  frame: { x: number; y: number; w: number; h: number }
  rotated?: boolean
  trimmed?: boolean
  spriteSourceSize?: { x: number; y: number; w: number; h: number }
  sourceSize: { w: number; h: number }
}

/** 图集 JSON 数据 */
export interface SpritesheetData {
  frames: Record<string, SpritesheetFrameData>
  meta: { scale?: string | number; image?: string; [key: string]: unknown }
  animations?: Record<string, string[]>
}

export interface Spritesheet {
  baseTexture: BaseTextureType
  textures: Record<string, TextureType>
  data: SpritesheetData | null
  resolution: number
  _frames: Record<string, SpritesheetFrameData> | null
  _frameKeys: string[] | null
  _batchIndex: number
  _callback: ((textures: Record<string, TextureType>) => void) | null

  _updateResolution(resolutionFilename: string | null): number
  parse(callback: (textures: Record<string, TextureType>) => void): void
  _processFrames(initialFrameIndex: number): void
  _parseComplete(): void
  _nextBatch(): void
  destroy(destroyBase?: boolean): void
}

export interface SpritesheetConstructor {
  new (baseTexture: BaseTextureType, data: SpritesheetData, resolutionFilename?: string | null): Spritesheet
  (baseTexture: BaseTextureType, data: SpritesheetData, resolutionFilename?: string | null): void
  prototype: Spritesheet
  readonly BATCH_SIZE: number
}

export const Spritesheet = function (
  this: Spritesheet,
  baseTexture: BaseTextureType,
  data: SpritesheetData,
  resolutionFilename: string | null = null,
) {
  this.baseTexture = baseTexture
  this.textures = {}
  this.data = data
  this.resolution = this._updateResolution(resolutionFilename || this.baseTexture.imageUrl)
  this._frames = this.data.frames
  this._frameKeys = Object.keys(this._frames)
  this._batchIndex = 0
  this._callback = null
} as SpritesheetConstructor

/** 单次处理的最大纹理数 */
Object.defineProperty(Spritesheet, 'BATCH_SIZE', {
  enumerable: true,
  configurable: true,
  get(): number {
    return 1000
  },
})

Spritesheet.prototype._updateResolution = function (this: Spritesheet, resolutionFilename: string | null): number {
  const scale = this.data!.meta.scale

  // 用 null 默认值判断 URL 是否带分辨率前缀
  let resolution = getResolutionOfUrl(resolutionFilename as string, null as unknown as number)

  // URL 未提供分辨率 → 用 meta.scale 或默认 1
  if ((resolution as unknown) === null) {
    resolution = scale !== undefined ? parseFloat(scale as string) : 1
  }

  // 非 1 分辨率回写 baseTexture
  if (resolution !== 1) {
    this.baseTexture.resolution = resolution
    this.baseTexture.update()
  }

  return resolution
}

Spritesheet.prototype.parse = function (this: Spritesheet, callback: (textures: Record<string, TextureType>) => void): void {
  this._batchIndex = 0
  this._callback = callback

  if (this._frameKeys!.length <= Spritesheet.BATCH_SIZE) {
    this._processFrames(0)
    this._parseComplete()
  } else {
    this._nextBatch()
  }
}

Spritesheet.prototype._processFrames = function (this: Spritesheet, initialFrameIndex: number): void {
  let frameIndex = initialFrameIndex
  const maxFrames = Spritesheet.BATCH_SIZE

  while (frameIndex - initialFrameIndex < maxFrames && frameIndex < this._frameKeys!.length) {
    const i = this._frameKeys![frameIndex]
    const rect = this._frames![i].frame

    if (rect) {
      let frame: Rectangle
      let trim: Rectangle | undefined
      const orig = new Rectangle(0, 0, this._frames![i].sourceSize.w / this.resolution, this._frames![i].sourceSize.h / this.resolution)

      if (this._frames![i].rotated) {
        frame = new Rectangle(rect.x / this.resolution, rect.y / this.resolution, rect.h / this.resolution, rect.w / this.resolution)
      } else {
        frame = new Rectangle(rect.x / this.resolution, rect.y / this.resolution, rect.w / this.resolution, rect.h / this.resolution)
      }

      // 检查是否裁剪
      if (this._frames![i].trimmed) {
        trim = new Rectangle(
          this._frames![i].spriteSourceSize!.x / this.resolution,
          this._frames![i].spriteSourceSize!.y / this.resolution,
          rect.w / this.resolution,
          rect.h / this.resolution,
        )
      }

      this.textures[i] = new Texture(this.baseTexture, frame, orig, trim, this._frames![i].rotated ? 2 : 0)

      // 登记到全局纹理缓存（fromFrame/fromImage 可用）
      Texture.addToCache(this.textures[i], i)
    }

    frameIndex++
  }
}

Spritesheet.prototype._parseComplete = function (this: Spritesheet): void {
  const callback = this._callback!

  this._callback = null
  this._batchIndex = 0
  callback.call(this, this.textures)
}

Spritesheet.prototype._nextBatch = function (this: Spritesheet): void {
  this._processFrames(this._batchIndex * Spritesheet.BATCH_SIZE)
  this._batchIndex++
  setTimeout(() => {
    if (this._batchIndex * Spritesheet.BATCH_SIZE < this._frameKeys!.length) {
      this._nextBatch()
    } else {
      this._parseComplete()
    }
  }, 0)
}

Spritesheet.prototype.destroy = function (this: Spritesheet, destroyBase = false): void {
  for (const i in this.textures) {
    this.textures[i].destroy()
  }
  this._frames = null
  this._frameKeys = null
  this.data = null
  this.textures = null as unknown as Record<string, TextureType>
  if (destroyBase) {
    this.baseTexture.destroy()
  }
  this.baseTexture = null as unknown as BaseTextureType
}