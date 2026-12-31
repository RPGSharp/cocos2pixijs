/**
 * PIXI.Sprite —— 精灵（对照 pixi.js 20671-21244 行）
 *
 * MV 深度依赖：
 * - 加载时捕获 _renderCanvas/_renderWebGL 原型方法（_renderCanvas_PIXI 等）；
 * - calculateVertices 填充 vertexData（pixi-picture 直接消费）；
 * - _transformID/_textureID/_anchor/_texture 内部字段；
 * - texture setter 的 once('update') 与 _onTextureUpdate 缩放保持逻辑。
 */
import { BLEND_MODES } from '../const'
import { Container } from '../display/Container'
import type { Container as ContainerType, DestroyOptions } from '../display/Container'
import { ObservablePoint, Point } from '../math'
import type { ObservablePoint as ObservablePointType, Point as PointType } from '../math'
import { Rectangle } from '../geometry/Rectangle'
import type { Rectangle as RectangleType } from '../geometry/Rectangle'
import { Texture } from '../textures/Texture'
import type { Texture as TextureType } from '../textures/Texture'
import type { BaseTexture as BaseTextureType, TextureSource } from '../textures/BaseTexture'
import { sign, TextureCache } from '../utils'
import type { CanvasRendererLike, WebGLRendererLike } from '../renderers/RendererLike'
import type { TintCanvas } from '../utils/CanvasTinter'

const tempPoint = new Point()

export interface Sprite extends ContainerType {
  _anchor: ObservablePointType
  _texture: TextureType
  _width: number
  _height: number
  _tint: number
  _tintRGB: number
  blendMode: number
  shader: unknown | null
  cachedTint: number
  vertexData: Float32Array
  vertexTrimmedData: Float32Array | null
  _transformID: number
  _textureID: number
  _transformTrimmedID: number
  _textureTrimmedID: number
  pluginName: string
  /** 染色缓存纹理（CanvasSpriteRenderer 写入） */
  tintedTexture?: TintCanvas | HTMLImageElement

  anchor: ObservablePointType
  tint: number
  texture: TextureType

  _onTextureUpdate(): void
  _onAnchorUpdate(): void
  calculateVertices(): void
  calculateTrimmedVertices(): void
  containsPoint(point: PointType): boolean
}

export interface SpriteConstructor {
  new (texture?: TextureType): Sprite
  (texture?: TextureType): void
  prototype: Sprite
  from(source: string | TextureSource | BaseTextureType | TextureType): Sprite
  fromFrame(frameId: string): Sprite
  fromImage(imageId: string, crossorigin?: boolean | string, scaleMode?: number): Sprite
}

export const Sprite = function (this: Sprite, texture?: TextureType) {
  Container.call(this)

  this._anchor = new ObservablePoint(this._onAnchorUpdate, this)

  this._texture = null as unknown as TextureType
  this._width = 0
  this._height = 0

  this._tint = null as unknown as number
  this._tintRGB = null as unknown as number
  this.tint = 0xffffff

  this.blendMode = BLEND_MODES.NORMAL
  this.shader = null
  this.cachedTint = 0xffffff

  // 触发 texture setter
  this.texture = texture || Texture.EMPTY

  this.vertexData = new Float32Array(8)
  this.vertexTrimmedData = null

  this._transformID = -1
  this._textureID = -1
  this._transformTrimmedID = -1
  this._textureTrimmedID = -1

  this.pluginName = 'sprite'
} as SpriteConstructor

Sprite.prototype = Object.create(Container.prototype)
Sprite.prototype.constructor = Sprite

Sprite.prototype._onTextureUpdate = function (this: Sprite): void {
  this._textureID = -1
  this._textureTrimmedID = -1

  // _width 非 0 表示外部设置过宽高 → 保持宽高调整缩放
  if (this._width) {
    this.scale.x = sign(this.scale.x) * this._width / this._texture.orig.width
  }

  if (this._height) {
    this.scale.y = sign(this.scale.y) * this._height / this._texture.orig.height
  }
}

Sprite.prototype._onAnchorUpdate = function (this: Sprite): void {
  this._transformID = -1
  this._transformTrimmedID = -1
}

Sprite.prototype.calculateVertices = function (this: Sprite): void {
  if (this._transformID === this.transform._worldID && this._textureID === this._texture._updateID) {
    return
  }

  this._transformID = this.transform._worldID
  this._textureID = this._texture._updateID

  const texture = this._texture
  const wt = this.transform.worldTransform
  const a = wt.a
  const b = wt.b
  const c = wt.c
  const d = wt.d
  const tx = wt.tx
  const ty = wt.ty
  const vertexData = this.vertexData
  const trim = texture.trim
  const orig = texture.orig
  const anchor = this._anchor

  let w0 = 0
  let w1 = 0
  let h0 = 0
  let h1 = 0

  if (trim) {
    // 裁剪纹理：先补回裁剪偏移再变换
    w1 = trim.x - anchor._x * orig.width
    w0 = w1 + trim.width

    h1 = trim.y - anchor._y * orig.height
    h0 = h1 + trim.height
  } else {
    w1 = -anchor._x * orig.width
    w0 = w1 + orig.width

    h1 = -anchor._y * orig.height
    h0 = h1 + orig.height
  }

  // xy
  vertexData[0] = a * w1 + c * h1 + tx
  vertexData[1] = d * h1 + b * w1 + ty

  // xy
  vertexData[2] = a * w0 + c * h1 + tx
  vertexData[3] = d * h1 + b * w0 + ty

  // xy
  vertexData[4] = a * w0 + c * h0 + tx
  vertexData[5] = d * h0 + b * w0 + ty

  // xy
  vertexData[6] = a * w1 + c * h0 + tx
  vertexData[7] = d * h0 + b * w1 + ty
}

Sprite.prototype.calculateTrimmedVertices = function (this: Sprite): void {
  if (!this.vertexTrimmedData) {
    this.vertexTrimmedData = new Float32Array(8)
  } else if (this._transformTrimmedID === this.transform._worldID && this._textureTrimmedID === this._texture._updateID) {
    return
  }

  this._transformTrimmedID = this.transform._worldID
  this._textureTrimmedID = this._texture._updateID

  const texture = this._texture
  const vertexData = this.vertexTrimmedData
  const orig = texture.orig
  const anchor = this._anchor

  const wt = this.transform.worldTransform
  const a = wt.a
  const b = wt.b
  const c = wt.c
  const d = wt.d
  const tx = wt.tx
  const ty = wt.ty

  const w1 = -anchor._x * orig.width
  const w0 = w1 + orig.width

  const h1 = -anchor._y * orig.height
  const h0 = h1 + orig.height

  vertexData[0] = a * w1 + c * h1 + tx
  vertexData[1] = d * h1 + b * w1 + ty

  vertexData[2] = a * w0 + c * h1 + tx
  vertexData[3] = d * h1 + b * w0 + ty

  vertexData[4] = a * w0 + c * h0 + tx
  vertexData[5] = d * h0 + b * w0 + ty

  vertexData[6] = a * w1 + c * h0 + tx
  vertexData[7] = d * h0 + b * w1 + ty
}

Sprite.prototype._renderWebGL = function (this: Sprite, renderer: WebGLRendererLike): void {
  this.calculateVertices()

  renderer.setObjectRenderer(renderer.plugins[this.pluginName])
  renderer.plugins[this.pluginName].render(this)
}

Sprite.prototype._renderCanvas = function (this: Sprite, renderer: CanvasRendererLike): void {
  renderer.plugins[this.pluginName].render(this)
}

Sprite.prototype._calculateBounds = function (this: Sprite): void {
  const trim = this._texture.trim
  const orig = this._texture.orig

  if (!trim || (trim.width === orig.width && trim.height === orig.height)) {
    // 无裁剪：常规计算
    this.calculateVertices()
    this._bounds.addQuad(this.vertexData)
  } else {
    // 裁剪纹理：用未裁剪包围盒
    this.calculateTrimmedVertices()
    this._bounds.addQuad(this.vertexTrimmedData!)
  }
}

Sprite.prototype.getLocalBounds = function (this: Sprite, rect?: RectangleType): RectangleType {
  // 无子对象时走快速路径
  if (this.children.length === 0) {
    this._bounds.minX = this._texture.orig.width * -this._anchor._x
    this._bounds.minY = this._texture.orig.height * -this._anchor._y
    this._bounds.maxX = this._texture.orig.width * (1 - this._anchor._x)
    this._bounds.maxY = this._texture.orig.height * (1 - this._anchor._y)

    if (!rect) {
      if (!this._localBoundsRect) {
        this._localBoundsRect = new Rectangle()
      }

      rect = this._localBoundsRect
    }

    return this._bounds.getRectangle(rect)
  }

  return Container.prototype.getLocalBounds.call(this, rect)
}

Sprite.prototype.containsPoint = function (this: Sprite, point: PointType): boolean {
  this.worldTransform.applyInverse(point, tempPoint)

  const width = this._texture.orig.width
  const height = this._texture.orig.height
  const x1 = -width * this.anchor.x
  let y1 = 0

  if (tempPoint.x >= x1 && tempPoint.x < x1 + width) {
    y1 = -height * this.anchor.y

    if (tempPoint.y >= y1 && tempPoint.y < y1 + height) {
      return true
    }
  }

  return false
}

Sprite.prototype.destroy = function (this: Sprite, options?: DestroyOptions | boolean): void {
  Container.prototype.destroy.call(this, options)

  this._anchor = null as unknown as ObservablePointType

  const destroyTexture = typeof options === 'boolean' ? options : options && options.texture

  if (destroyTexture) {
    const destroyBaseTexture = typeof options === 'boolean' ? options : options && options.baseTexture

    this._texture.destroy(!!destroyBaseTexture)
  }

  this._texture = null as unknown as TextureType
  this.shader = null
}

// ---- 静态工厂 ----

Sprite.from = function (source: string | TextureSource | BaseTextureType | TextureType): Sprite {
  return new Sprite(Texture.from(source))
}

Sprite.fromFrame = function (frameId: string): Sprite {
  const texture = TextureCache[frameId] as TextureType | undefined

  if (!texture) {
    throw new Error('The frameId "' + frameId + '" does not exist in the texture cache')
  }

  return new Sprite(texture)
}

Sprite.fromImage = function (imageId: string, crossorigin?: boolean | string, scaleMode?: number): Sprite {
  return new Sprite(Texture.fromImage(imageId, crossorigin, scaleMode))
}

// ---- 访问器 ----

Object.defineProperty(Sprite.prototype, 'width', {
  enumerable: true,
  configurable: true,
  get(this: Sprite): number {
    return Math.abs(this.scale.x) * this._texture.orig.width
  },
  set(this: Sprite, value: number) {
    const s = sign(this.scale.x) || 1

    this.scale.x = (s * value) / this._texture.orig.width
    this._width = value
  },
})

Object.defineProperty(Sprite.prototype, 'height', {
  enumerable: true,
  configurable: true,
  get(this: Sprite): number {
    return Math.abs(this.scale.y) * this._texture.orig.height
  },
  set(this: Sprite, value: number) {
    const s = sign(this.scale.y) || 1

    this.scale.y = (s * value) / this._texture.orig.height
    this._height = value
  },
})

Object.defineProperty(Sprite.prototype, 'anchor', {
  enumerable: true,
  configurable: true,
  get(this: Sprite): ObservablePointType {
    return this._anchor
  },
  set(this: Sprite, value: ObservablePointType) {
    this._anchor.copy(value)
  },
})

Object.defineProperty(Sprite.prototype, 'tint', {
  enumerable: true,
  configurable: true,
  get(this: Sprite): number {
    return this._tint
  },
  set(this: Sprite, value: number) {
    this._tint = value
    this._tintRGB = (value >> 16) + (value & 0xff00) + ((value & 0xff) << 16)
  },
})

Object.defineProperty(Sprite.prototype, 'texture', {
  enumerable: true,
  configurable: true,
  get(this: Sprite): TextureType {
    return this._texture
  },
  set(this: Sprite, value: TextureType) {
    if (this._texture === value) {
      return
    }

    this._texture = value
    this.cachedTint = 0xffffff

    this._textureID = -1
    this._textureTrimmedID = -1

    if (value) {
      // 等待纹理加载完成
      if (value.baseTexture.hasLoaded) {
        this._onTextureUpdate()
      } else {
        value.once('update', this._onTextureUpdate, this)
      }
    }
  },
})