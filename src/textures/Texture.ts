/**
 * PIXI.Texture —— 纹理（对照 pixi.js 25539-26148 行）
 *
 * 关键语义：
 * - frame setter 越界抛错（MV Bitmap._renewCanvas 依赖）；
 * - noFrame 时监听 baseTexture 'update' 自动跟随尺寸；
 * - _updateID 递增驱动 UV/染色缓存失效；
 * - EMPTY/WHITE 静态纹理不可销毁（removeAllHandlers）。
 *
 * 与原版差异：WHITE 改为惰性创建（首次访问时），避免非浏览器环境模块求值崩溃；
 * fromVideo/fromVideoUrl 待 P1 VideoBaseTexture 实现。
 */
import { Rectangle } from '../geometry/Rectangle'
import type { Rectangle as RectangleType } from '../geometry/Rectangle'
import { settings } from '../settings'
import { getResolutionOfUrl, TextureCache } from '../utils'
import { EventEmitter } from '../utils/EventEmitter'
import type { EventEmitter as EventEmitterType } from '../utils/EventEmitter'
import { BaseTexture } from './BaseTexture'
import type { BaseTexture as BaseTextureType, PixiCanvas, TextureSource } from './BaseTexture'
import { TextureUvs } from './TextureUvs'
import type { TextureUvs as TextureUvsType } from './TextureUvs'
import type { TextureTransform as TextureTransformType } from './TextureTransform'

export interface Texture extends EventEmitterType {
  noFrame: boolean
  baseTexture: BaseTextureType
  _frame: RectangleType
  trim: RectangleType | null
  valid: boolean
  requiresUpdate: boolean
  _uvs: TextureUvsType | null
  orig: RectangleType
  _rotate: number
  _updateID: number
  transform: TextureTransformType | null
  textureCacheIds: string[] | null
  /** 染色缓存（CanvasTinter 使用） */
  tintCache?: Record<string, import('../utils/CanvasTinter').TintCanvas | HTMLImageElement>

  frame: RectangleType
  rotate: number
  readonly width: number
  readonly height: number

  update(): void
  onBaseTextureLoaded(baseTexture: BaseTextureType): void
  onBaseTextureUpdated(baseTexture: BaseTextureType): void
  destroy(destroyBase?: boolean): void
  clone(): Texture
  _updateUvs(): void
}

export interface TextureConstructor {
  new (baseTexture: BaseTextureType | Texture, frame?: RectangleType, orig?: RectangleType, trim?: RectangleType, rotate?: number | boolean): Texture
  (baseTexture: BaseTextureType | Texture, frame?: RectangleType, orig?: RectangleType, trim?: RectangleType, rotate?: number | boolean): void
  prototype: Texture
  fromImage(imageUrl: string, crossorigin?: boolean | string, scaleMode?: number, sourceScale?: number): Texture
  fromFrame(frameId: string): Texture
  fromCanvas(canvas: PixiCanvas, scaleMode?: number, origin?: string): Texture
  fromVideo(video: HTMLVideoElement | string, scaleMode?: number): Texture
  fromVideoUrl(videoUrl: string, scaleMode?: number): Texture
  from(source: string | TextureSource | BaseTextureType | Texture): Texture
  fromLoader(source: TextureSource, imageUrl: string, name?: string): Texture
  addToCache(texture: Texture, id: string): void
  removeFromCache(texture: string | Texture): Texture | null
  EMPTY: Texture
  readonly WHITE: Texture
}

export const Texture = function (
  this: Texture,
  baseTexture: BaseTextureType | Texture,
  frame?: RectangleType,
  orig?: RectangleType,
  trim?: RectangleType,
  rotate?: number | boolean,
) {
  EventEmitter.call(this)

  this.noFrame = false

  if (!frame) {
    this.noFrame = true
    frame = new Rectangle(0, 0, 1, 1)
  }

  // 传入 Texture 时取其 baseTexture
  if (baseTexture instanceof Texture) {
    baseTexture = baseTexture.baseTexture
  }

  this.baseTexture = baseTexture
  this._frame = frame
  this.trim = trim || null
  this.valid = false
  this.requiresUpdate = false
  this._uvs = null
  this.orig = orig || frame

  this._rotate = Number(rotate || 0)

  if (rotate === true) {
    // 旧 texturepacker 兼容：true 表示旋转 2
    this._rotate = 2
  } else if (this._rotate % 2 !== 0) {
    throw new Error('attempt to use diamond-shaped UVs. If you are sure, set rotation manually')
  }

  if (baseTexture.hasLoaded) {
    if (this.noFrame) {
      frame = new Rectangle(0, 0, baseTexture.width, baseTexture.height)

      // 无 frame 时跟随 baseTexture 尺寸变化
      baseTexture.on('update', this.onBaseTextureUpdated, this)
    }
    this.frame = frame
  } else {
    baseTexture.once('loaded', this.onBaseTextureLoaded, this)
  }

  this._updateID = 0
  this.transform = null
  this.textureCacheIds = []
} as TextureConstructor

Texture.prototype = Object.create(EventEmitter.prototype)
Texture.prototype.constructor = Texture

Texture.prototype.update = function (this: Texture): void {
  this.baseTexture.update()
}

Texture.prototype.onBaseTextureLoaded = function (this: Texture, baseTexture: BaseTextureType): void {
  this._updateID++

  if (this.noFrame) {
    this.frame = new Rectangle(0, 0, baseTexture.width, baseTexture.height)
  } else {
    this.frame = this._frame
  }

  this.baseTexture.on('update', this.onBaseTextureUpdated, this)
  this.emit('update', this)
}

Texture.prototype.onBaseTextureUpdated = function (this: Texture, baseTexture: BaseTextureType): void {
  this._updateID++

  this._frame.width = baseTexture.width
  this._frame.height = baseTexture.height

  this.emit('update', this)
}

Texture.prototype.destroy = function (this: Texture, destroyBase?: boolean): void {
  if (this.baseTexture) {
    if (destroyBase) {
      if (this.baseTexture.imageUrl && TextureCache[this.baseTexture.imageUrl]) {
        Texture.removeFromCache(this.baseTexture.imageUrl)
      }

      this.baseTexture.destroy()
    }

    this.baseTexture.off('update', this.onBaseTextureUpdated, this)
    this.baseTexture.off('loaded', this.onBaseTextureLoaded, this)

    this.baseTexture = null as unknown as BaseTextureType
  }

  this._frame = null as unknown as RectangleType
  this._uvs = null
  this.trim = null
  this.orig = null as unknown as RectangleType

  this.valid = false

  Texture.removeFromCache(this)
  this.textureCacheIds = null
}

Texture.prototype.clone = function (this: Texture): Texture {
  return new Texture(this.baseTexture, this.frame, this.orig, this.trim || undefined, this.rotate)
}

Texture.prototype._updateUvs = function (this: Texture): void {
  if (!this._uvs) {
    this._uvs = new TextureUvs()
  }

  this._uvs.set(this._frame, this.baseTexture, this.rotate)

  this._updateID++
}

// ---- 访问器 ----

Object.defineProperty(Texture.prototype, 'frame', {
  enumerable: true,
  configurable: true,
  get(this: Texture): RectangleType {
    return this._frame
  },
  set(this: Texture, frame: RectangleType) {
    this._frame = frame

    this.noFrame = false

    // 越界抛错（原版语义，MV 依赖）
    if (frame.x + frame.width > this.baseTexture.width || frame.y + frame.height > this.baseTexture.height) {
      throw new Error(
        'Texture Error: frame does not fit inside the base Texture dimensions: ' +
          'X: ' + frame.x + ' + ' + frame.width + ' = ' + (frame.x + frame.width) + ' > ' + this.baseTexture.width + ' ' +
          'Y: ' + frame.y + ' + ' + frame.height + ' = ' + (frame.y + frame.height) + ' > ' + this.baseTexture.height,
      )
    }

    this.valid = !!(frame && frame.width && frame.height && this.baseTexture.hasLoaded)

    if (!this.trim && !this.rotate) {
      this.orig = frame
    }

    if (this.valid) {
      this._updateUvs()
    }
  },
})

Object.defineProperty(Texture.prototype, 'rotate', {
  enumerable: true,
  configurable: true,
  get(this: Texture): number {
    return this._rotate
  },
  set(this: Texture, rotate: number) {
    this._rotate = rotate
    if (this.valid) {
      this._updateUvs()
    }
  },
})

Object.defineProperty(Texture.prototype, 'width', {
  enumerable: true,
  configurable: true,
  get(this: Texture): number {
    return this.orig.width
  },
})

Object.defineProperty(Texture.prototype, 'height', {
  enumerable: true,
  configurable: true,
  get(this: Texture): number {
    return this.orig.height
  },
})

// ---- 静态工厂 ----

Texture.fromImage = function (
  imageUrl: string,
  crossorigin?: boolean | string,
  scaleMode?: number,
  sourceScale?: number,
): Texture {
  let texture = TextureCache[imageUrl] as Texture | undefined

  if (!texture) {
    texture = new Texture(BaseTexture.fromImage(imageUrl, crossorigin, scaleMode, sourceScale))
    Texture.addToCache(texture, imageUrl)
  }

  return texture
}

Texture.fromFrame = function (frameId: string): Texture {
  const texture = TextureCache[frameId] as Texture | undefined

  if (!texture) {
    throw new Error('The frameId "' + frameId + '" does not exist in the texture cache')
  }

  return texture
}

Texture.fromCanvas = function (canvas: PixiCanvas, scaleMode?: number, origin = 'canvas'): Texture {
  return new Texture(BaseTexture.fromCanvas(canvas, scaleMode, origin))
}

Texture.fromVideo = function (_video: HTMLVideoElement | string, _scaleMode?: number): Texture {
  // P1：VideoBaseTexture 尚未实现
  throw new Error('Texture.fromVideo 尚未实现（VideoBaseTexture 列入 P1 路线图）')
}

Texture.fromVideoUrl = function (_videoUrl: string, _scaleMode?: number): Texture {
  throw new Error('Texture.fromVideoUrl 尚未实现（VideoBaseTexture 列入 P1 路线图）')
}

Texture.from = function (source: string | TextureSource | BaseTextureType | Texture): Texture {
  if (typeof source === 'string') {
    const texture = TextureCache[source] as Texture | undefined

    if (!texture) {
      const isVideo = source.match(/\.(mp4|webm|ogg|h264|avi|mov)$/) !== null

      if (isVideo) {
        return Texture.fromVideoUrl(source)
      }

      return Texture.fromImage(source)
    }

    return texture
  } else if (typeof HTMLImageElement !== 'undefined' && source instanceof HTMLImageElement) {
    return new Texture(BaseTexture.from(source))
  } else if (typeof HTMLCanvasElement !== 'undefined' && source instanceof HTMLCanvasElement) {
    return Texture.fromCanvas(source, settings.SCALE_MODE, 'HTMLCanvasElement')
  } else if (typeof HTMLVideoElement !== 'undefined' && source instanceof HTMLVideoElement) {
    return Texture.fromVideo(source)
  } else if (source instanceof BaseTexture) {
    return new Texture(source)
  }

  // 假定已是 Texture
  return source as Texture
}

Texture.fromLoader = function (source: TextureSource, imageUrl: string, name?: string): Texture {
  const baseTexture = new BaseTexture(source, undefined, getResolutionOfUrl(imageUrl))
  const texture = new Texture(baseTexture)

  baseTexture.imageUrl = imageUrl

  if (!name) {
    name = imageUrl
  }

  BaseTexture.addToCache(texture.baseTexture, name)
  Texture.addToCache(texture, name)

  if (name !== imageUrl) {
    BaseTexture.addToCache(texture.baseTexture, imageUrl)
    Texture.addToCache(texture, imageUrl)
  }

  return texture
}

Texture.addToCache = function (texture: Texture, id: string): void {
  if (id) {
    if (texture.textureCacheIds!.indexOf(id) === -1) {
      texture.textureCacheIds!.push(id)
    }

    if (TextureCache[id]) {
      console.warn('Texture added to the cache with an id [' + id + '] that already had an entry')
    }

    TextureCache[id] = texture
  }
}

Texture.removeFromCache = function (texture: string | Texture): Texture | null {
  if (typeof texture === 'string') {
    const textureFromCache = TextureCache[texture] as Texture | undefined

    if (textureFromCache) {
      const index = textureFromCache.textureCacheIds!.indexOf(texture)

      if (index > -1) {
        textureFromCache.textureCacheIds!.splice(index, 1)
      }

      delete TextureCache[texture]

      return textureFromCache
    }
  } else if (texture && texture.textureCacheIds) {
    for (let i = 0; i < texture.textureCacheIds.length; ++i) {
      // 仅当缓存条目确为本纹理时删除
      if (TextureCache[texture.textureCacheIds[i]] === texture) {
        delete TextureCache[texture.textureCacheIds[i]]
      }
    }

    texture.textureCacheIds.length = 0

    return texture
  }

  return null
}

/** 移除事件/销毁能力（EMPTY/WHITE 不可销毁） */
function removeAllHandlers(tex: Texture | BaseTextureType): void {
  tex.destroy = function _emptyDestroy() { /* 空 */ }
  tex.on = function _emptyOn() { return tex } as typeof tex.on
  tex.once = function _emptyOnce() { return tex } as typeof tex.once
  tex.emit = function _emptyEmit() { return false } as typeof tex.emit
}

// EMPTY：无源基础纹理（不触碰 document，可立即创建）
Texture.EMPTY = new Texture(new BaseTexture())
removeAllHandlers(Texture.EMPTY)
removeAllHandlers(Texture.EMPTY.baseTexture)

// WHITE：10x10 白色纹理（惰性创建，避免非浏览器环境求值崩溃；语义等价）
let whiteTexture: Texture | null = null

Object.defineProperty(Texture, 'WHITE', {
  enumerable: true,
  configurable: true,
  get(): Texture {
    if (!whiteTexture) {
      const canvas = document.createElement('canvas')

      canvas.width = 10
      canvas.height = 10

      const context = canvas.getContext('2d')!

      context.fillStyle = 'white'
      context.fillRect(0, 0, 10, 10)

      whiteTexture = new Texture(new BaseTexture(canvas))
      removeAllHandlers(whiteTexture)
      removeAllHandlers(whiteTexture.baseTexture)
    }

    return whiteTexture
  },
})