/**
 * PIXI.BaseTexture —— 基础纹理（对照 pixi.js 24250-25058 行）
 *
 * MV Bitmap 直接读写 width/height/scaleMode/mipmap 并调用 update()；
 * 保留库读取 _glTextures[CONTEXT_UID] 的 {gl,texture,format,type}。
 * 'update'/'dispose'/'loaded'/'error' 事件语义必须与原版一致。
 */
import { settings } from '../settings'
import { BaseTextureCache, decomposeDataUri, getResolutionOfUrl, getSvgSize, getUrlFileExtension, TextureCache, uid } from '../utils'
import { isPow2 } from '../utils/bit-twiddle'
import { determineCrossOrigin } from '../utils/determineCrossOrigin'
import { EventEmitter } from '../utils/EventEmitter'
import type { EventEmitter as EventEmitterType } from '../utils/EventEmitter'

/** 纹理源类型 */
export type TextureSource = HTMLImageElement | HTMLCanvasElement

/** _glTextures[uid] 记录结构（M5 GLTexture 满足此形状） */
export interface BaseTextureGLRecord {
  gl: WebGLRenderingContext
  texture: WebGLTexture
  format: number
  type: number
  width: number
  height: number
  premultiplyAlpha: boolean
  mipmap: boolean
}

/** 带 _pixiId 的 canvas */
export type PixiCanvas = HTMLCanvasElement & { _pixiId?: string }

export interface BaseTexture extends EventEmitterType {
  uid: number
  touched: number
  resolution: number
  width: number
  height: number
  realWidth: number
  realHeight: number
  scaleMode: number
  hasLoaded: boolean
  isLoading: boolean
  source: TextureSource | null
  origSource: HTMLImageElement | null
  imageType: string | null
  sourceScale: number
  premultipliedAlpha: boolean
  imageUrl: string | null
  isPowerOfTwo: boolean
  mipmap: boolean
  wrapMode: number
  _glTextures: Record<number, BaseTextureGLRecord>
  /** RenderTexture 专用：渲染器 ID → RenderTarget（BaseRenderTexture 设置） */
  _glRenderTargets?: Record<number, unknown>
  _enabled: number
  _virtalBoundId: number
  _destroyed: boolean
  textureCacheIds: string[] | null

  update(): void
  _updateDimensions(): void
  loadSource(source: TextureSource): void
  _updateImageType(): void
  _loadSvgSource(): void
  _loadSvgSourceUsingDataUri(dataUri: { encoding?: string; data: string }): void
  _loadSvgSourceUsingXhr(): void
  _loadSvgSourceUsingString(svgString: string): void
  _sourceLoaded(): void
  destroy(): void
  dispose(): void
  updateSourceImage(newSrc: string): void
}

export interface BaseTextureConstructor {
  new (source?: TextureSource | null, scaleMode?: number, resolution?: number): BaseTexture
  (source?: TextureSource | null, scaleMode?: number, resolution?: number): void
  prototype: BaseTexture
  fromImage(imageUrl: string, crossorigin?: boolean | string, scaleMode?: number, sourceScale?: number): BaseTexture
  fromCanvas(canvas: PixiCanvas, scaleMode?: number, origin?: string): BaseTexture
  from(source: string | TextureSource | BaseTexture, scaleMode?: number, sourceScale?: number): BaseTexture
  addToCache(baseTexture: BaseTexture, id: string): void
  removeFromCache(baseTexture: string | BaseTexture): BaseTexture | null
}

export const BaseTexture = function (this: BaseTexture, source?: TextureSource | null, scaleMode?: number, resolution?: number) {
  EventEmitter.call(this)

  this.uid = uid()
  this.touched = 0

  this.resolution = resolution || settings.RESOLUTION

  this.width = 100
  this.height = 100
  this.realWidth = 100
  this.realHeight = 100

  this.scaleMode = scaleMode !== undefined ? scaleMode : settings.SCALE_MODE

  this.hasLoaded = false
  this.isLoading = false

  this.source = null
  this.origSource = null
  this.imageType = null
  this.sourceScale = 1.0

  this.premultipliedAlpha = true

  this.imageUrl = null
  this.isPowerOfTwo = false

  this.mipmap = settings.MIPMAP_TEXTURES
  this.wrapMode = settings.WRAP_MODE

  this._glTextures = {}
  this._enabled = 0
  this._virtalBoundId = -1

  this._destroyed = false
  this.textureCacheIds = []

  // 未传 source 时不尝试加载
  if (source) {
    this.loadSource(source)
  }
} as BaseTextureConstructor

BaseTexture.prototype = Object.create(EventEmitter.prototype)
BaseTexture.prototype.constructor = BaseTexture

BaseTexture.prototype.update = function (this: BaseTexture): void {
  // SVG 尺寸在加载期处理
  if (this.imageType !== 'svg') {
    const source = this.source as HTMLImageElement & { videoWidth?: number; videoHeight?: number }

    this.realWidth = source.naturalWidth || source.videoWidth || source.width
    this.realHeight = source.naturalHeight || source.videoHeight || source.height

    this._updateDimensions()
  }

  this.emit('update', this)
}

BaseTexture.prototype._updateDimensions = function (this: BaseTexture): void {
  this.width = this.realWidth / this.resolution
  this.height = this.realHeight / this.resolution

  this.isPowerOfTwo = isPow2(this.realWidth) && isPow2(this.realHeight)
}

BaseTexture.prototype.loadSource = function (this: BaseTexture, source: TextureSource): void {
  const wasLoading = this.isLoading

  this.hasLoaded = false
  this.isLoading = false

  if (wasLoading && this.source) {
    ;(this.source as HTMLImageElement).onload = null
    ;(this.source as HTMLImageElement).onerror = null
  }

  const firstSourceLoaded = !this.source

  this.source = source

  const img = source as HTMLImageElement
  // 以 getContext 存在与否区分 canvas 与 image（原版语义）
  const isCanvas = 'getContext' in source

  // 源已就绪（图片 complete 或 canvas）且有尺寸
  if (((img.src && img.complete) || isCanvas) && source.width && source.height) {
    this._updateImageType()

    if (this.imageType === 'svg') {
      this._loadSvgSource()
    } else {
      this._sourceLoaded()
    }

    if (firstSourceLoaded) {
      this.emit('loaded', this)
    }
  } else if (!isCanvas) {
    // 图片未就绪：挂加载监听
    this.isLoading = true

    const scope = this

    img.onload = function () {
      scope._updateImageType()
      img.onload = null
      img.onerror = null

      if (!scope.isLoading) {
        return
      }

      scope.isLoading = false
      scope._sourceLoaded()

      if (scope.imageType === 'svg') {
        scope._loadSvgSource()

        return
      }

      scope.emit('loaded', scope)
    }

    img.onerror = function () {
      img.onload = null
      img.onerror = null

      if (!scope.isLoading) {
        return
      }

      scope.isLoading = false
      scope.emit('error', scope)
    }

    // complete 可能在脚本执行期间变化，挂监听后需复查
    if (img.complete && img.src) {
      img.onload = null
      img.onerror = null

      if (scope.imageType === 'svg') {
        scope._loadSvgSource()

        return
      }

      this.isLoading = false

      if (source.width && source.height) {
        this._sourceLoaded()

        if (wasLoading) {
          this.emit('loaded', this)
        }
      } else if (wasLoading) {
        this.emit('error', this)
      }
    }
  }
}

BaseTexture.prototype._updateImageType = function (this: BaseTexture): void {
  if (!this.imageUrl) {
    return
  }

  const dataUri = decomposeDataUri(this.imageUrl)
  let imageType: string | undefined

  if (dataUri && dataUri.mediaType === 'image') {
    const firstSubType = dataUri.subType!.split('+')[0]

    imageType = getUrlFileExtension('.' + firstSubType)

    if (!imageType) {
      throw new Error('Invalid image type in data URI.')
    }
  } else {
    imageType = getUrlFileExtension(this.imageUrl)

    if (!imageType) {
      imageType = 'png'
    }
  }

  this.imageType = imageType
}

BaseTexture.prototype._loadSvgSource = function (this: BaseTexture): void {
  if (this.imageType !== 'svg') {
    return
  }

  const dataUri = decomposeDataUri(this.imageUrl!)

  if (dataUri) {
    this._loadSvgSourceUsingDataUri(dataUri)
  } else {
    this._loadSvgSourceUsingXhr()
  }
}

BaseTexture.prototype._loadSvgSourceUsingDataUri = function (
  this: BaseTexture,
  dataUri: { encoding?: string; data: string },
): void {
  let svgString: string

  if (dataUri.encoding === 'base64') {
    if (typeof atob !== 'function') {
      throw new Error("Your browser doesn't support base64 conversions.")
    }
    svgString = atob(dataUri.data)
  } else {
    svgString = dataUri.data
  }

  this._loadSvgSourceUsingString(svgString)
}

BaseTexture.prototype._loadSvgSourceUsingXhr = function (this: BaseTexture): void {
  const svgXhr = new XMLHttpRequest()

  svgXhr.onload = () => {
    if (svgXhr.readyState !== svgXhr.DONE || svgXhr.status !== 200) {
      throw new Error('Failed to load SVG using XHR.')
    }

    this._loadSvgSourceUsingString(svgXhr.response)
  }

  svgXhr.onerror = () => this.emit('error', this)

  svgXhr.open('GET', this.imageUrl!, true)
  svgXhr.send()
}

BaseTexture.prototype._loadSvgSourceUsingString = function (this: BaseTexture, svgString: string): void {
  const svgSize = getSvgSize(svgString)

  const svgWidth = svgSize.width
  const svgHeight = svgSize.height

  if (!svgWidth || !svgHeight) {
    throw new Error('The SVG image must have width and height defined (in pixels), canvas API needs them.')
  }

  this.realWidth = Math.round(svgWidth * this.sourceScale)
  this.realHeight = Math.round(svgHeight * this.sourceScale)

  this._updateDimensions()

  const canvas = document.createElement('canvas') as PixiCanvas

  canvas.width = this.realWidth
  canvas.height = this.realHeight
  canvas._pixiId = 'canvas_' + uid()

  canvas.getContext('2d')!.drawImage(this.source!, 0, 0, svgWidth, svgHeight, 0, 0, this.realWidth, this.realHeight)

  this.origSource = this.source as HTMLImageElement
  this.source = canvas

  BaseTexture.addToCache(this, canvas._pixiId!)

  this.isLoading = false
  this._sourceLoaded()
  this.emit('loaded', this)
}

BaseTexture.prototype._sourceLoaded = function (this: BaseTexture): void {
  this.hasLoaded = true
  this.update()
}

BaseTexture.prototype.destroy = function (this: BaseTexture): void {
  if (this.imageUrl) {
    delete TextureCache[this.imageUrl]

    this.imageUrl = null

    const nav = navigator as Navigator & { isCocoonJS?: boolean }

    if (!nav.isCocoonJS) {
      ;(this.source as HTMLImageElement).src = ''
    }
  }

  this.source = null

  this.dispose()

  BaseTexture.removeFromCache(this)
  this.textureCacheIds = null

  this._destroyed = true
}

BaseTexture.prototype.dispose = function (this: BaseTexture): void {
  this.emit('dispose', this)
}

BaseTexture.prototype.updateSourceImage = function (this: BaseTexture, newSrc: string): void {
  ;(this.source as HTMLImageElement).src = newSrc

  this.loadSource(this.source!)
}

// ---- 静态工厂 ----

BaseTexture.fromImage = function (
  imageUrl: string,
  crossorigin?: boolean | string,
  scaleMode?: number,
  sourceScale?: number,
): BaseTexture {
  let baseTexture = BaseTextureCache[imageUrl] as BaseTexture | undefined

  if (!baseTexture) {
    const image = new Image()

    if (crossorigin === undefined && imageUrl.indexOf('data:') !== 0) {
      image.crossOrigin = determineCrossOrigin(imageUrl)
    } else if (crossorigin) {
      image.crossOrigin = typeof crossorigin === 'string' ? crossorigin : 'anonymous'
    }

    baseTexture = new BaseTexture(image, scaleMode)
    baseTexture.imageUrl = imageUrl

    if (sourceScale) {
      baseTexture.sourceScale = sourceScale
    }

    // url 含 @2x 时视为高分辨率资源
    baseTexture.resolution = getResolutionOfUrl(imageUrl)

    image.src = imageUrl // 触发加载

    BaseTexture.addToCache(baseTexture, imageUrl)
  }

  return baseTexture
}

BaseTexture.fromCanvas = function (canvas: PixiCanvas, scaleMode?: number, origin = 'canvas'): BaseTexture {
  if (!canvas._pixiId) {
    canvas._pixiId = origin + '_' + uid()
  }

  let baseTexture = BaseTextureCache[canvas._pixiId] as BaseTexture | undefined

  if (!baseTexture) {
    baseTexture = new BaseTexture(canvas, scaleMode)
    BaseTexture.addToCache(baseTexture, canvas._pixiId)
  }

  return baseTexture
}

BaseTexture.from = function (
  source: string | TextureSource | BaseTexture,
  scaleMode?: number,
  sourceScale?: number,
): BaseTexture {
  if (typeof source === 'string') {
    return BaseTexture.fromImage(source, undefined, scaleMode, sourceScale)
  } else if (typeof HTMLImageElement !== 'undefined' && source instanceof HTMLImageElement) {
    const imageUrl = source.src
    let baseTexture = BaseTextureCache[imageUrl] as BaseTexture | undefined

    if (!baseTexture) {
      baseTexture = new BaseTexture(source, scaleMode)
      baseTexture.imageUrl = imageUrl

      if (sourceScale) {
        baseTexture.sourceScale = sourceScale
      }

      baseTexture.resolution = getResolutionOfUrl(imageUrl)

      BaseTexture.addToCache(baseTexture, imageUrl)
    }

    return baseTexture
  } else if (typeof HTMLCanvasElement !== 'undefined' && source instanceof HTMLCanvasElement) {
    return BaseTexture.fromCanvas(source, scaleMode)
  }

  // 假定已是 BaseTexture
  return source as BaseTexture
}

BaseTexture.addToCache = function (baseTexture: BaseTexture, id: string): void {
  if (id) {
    if (baseTexture.textureCacheIds!.indexOf(id) === -1) {
      baseTexture.textureCacheIds!.push(id)
    }

    if (BaseTextureCache[id]) {
      console.warn('BaseTexture added to the cache with an id [' + id + '] that already had an entry')
    }

    BaseTextureCache[id] = baseTexture
  }
}

BaseTexture.removeFromCache = function (baseTexture: string | BaseTexture): BaseTexture | null {
  if (typeof baseTexture === 'string') {
    const baseTextureFromCache = BaseTextureCache[baseTexture] as BaseTexture | undefined

    if (baseTextureFromCache) {
      const index = baseTextureFromCache.textureCacheIds!.indexOf(baseTexture)

      if (index > -1) {
        baseTextureFromCache.textureCacheIds!.splice(index, 1)
      }

      delete BaseTextureCache[baseTexture]

      return baseTextureFromCache
    }
  } else if (baseTexture && baseTexture.textureCacheIds) {
    for (let i = 0; i < baseTexture.textureCacheIds.length; ++i) {
      delete BaseTextureCache[baseTexture.textureCacheIds[i]]
    }

    baseTexture.textureCacheIds.length = 0

    return baseTexture
  }

  return null
}