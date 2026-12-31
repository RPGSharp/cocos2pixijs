/**
 * PIXI.extras.TilingSprite —— 平铺精灵（对照 pixi.js 30872-31281 行）
 *
 * MV 的 TilingSprite 继承 PIXI.extras.PictureTilingSprite（pixi-picture），
 * 后者继承本类；加载时捕获 updateTransform/_renderCanvas 原型方法。
 * Canvas 路径用 _canvasPattern 平铺（忠实移植）；WebGL 路径委托 plugins.tilingSprite（M8）。
 */
import { Sprite } from '../display/Sprite'
import type { Sprite as SpriteType } from '../display/Sprite'
import type { DestroyOptions } from '../display/Container'
import { TransformStatic } from '../display/TransformStatic'
import type { TransformStatic as TransformStaticType } from '../display/TransformStatic'
import { Rectangle } from '../geometry/Rectangle'
import type { Rectangle as RectangleType } from '../geometry/Rectangle'
import { Point } from '../math/Point'
import type { Point as PointType } from '../math/Point'
import { Texture } from '../textures/Texture'
import type { Texture as TextureType } from '../textures/Texture'
import { TextureTransform } from '../textures/TextureTransform'
import type { TextureTransform as TextureTransformType } from '../textures/TextureTransform'
import type { BaseTexture as BaseTextureType, TextureSource } from '../textures/BaseTexture'
import { CanvasRenderTarget } from '../renderers/canvas/CanvasRenderTarget'
import { CanvasTinter } from '../utils/CanvasTinter'
import { TextureCache } from '../utils'
import type { CanvasRenderer as CanvasRendererType } from '../renderers/canvas/CanvasRenderer'
import type { WebGLRendererLike } from '../renderers/RendererLike'

const tempPoint = new Point()

export interface TilingSprite extends SpriteType {
  tileTransform: TransformStaticType
  _canvasPattern: CanvasPattern | null
  uvTransform: TextureTransformType
  uvRespectAnchor: boolean
  clampMargin: number
  tileScale: PointType | import('../math/ObservablePoint').ObservablePoint
  tilePosition: PointType | import('../math/ObservablePoint').ObservablePoint
}

export interface TilingSpriteConstructor {
  new (texture?: TextureType, width?: number, height?: number): TilingSprite
  (texture?: TextureType, width?: number, height?: number): void
  prototype: TilingSprite
  from(source: string | TextureSource | BaseTextureType | TextureType, width?: number, height?: number): TilingSprite
  fromFrame(frameId: string, width?: number, height?: number): TilingSprite
  fromImage(imageId: string, width?: number, height?: number, crossorigin?: boolean | string, scaleMode?: number): TilingSprite
}

export const TilingSprite = function (this: TilingSprite, texture?: TextureType, width = 100, height = 100) {
  Sprite.call(this, texture)

  this.tileTransform = new TransformStatic()

  this._width = width
  this._height = height

  this._canvasPattern = null

  this.uvTransform = texture!.transform || new TextureTransform(texture!)

  this.pluginName = 'tilingSprite'

  this.uvRespectAnchor = false
} as TilingSpriteConstructor

TilingSprite.prototype = Object.create(Sprite.prototype)
TilingSprite.prototype.constructor = TilingSprite

TilingSprite.prototype._onTextureUpdate = function (this: TilingSprite): void {
  if (this.uvTransform) {
    this.uvTransform.texture = this._texture
  }
}

TilingSprite.prototype._renderWebGL = function (this: TilingSprite, renderer: WebGLRendererLike): void {
  const texture = this._texture

  if (!texture || !texture.valid) {
    return
  }

  this.tileTransform.updateLocalTransform()
  this.uvTransform.update()

  renderer.setObjectRenderer(renderer.plugins[this.pluginName])
  renderer.plugins[this.pluginName].render(this)
}

TilingSprite.prototype._renderCanvas = function (this: TilingSprite, renderer: CanvasRendererType): void {
  const texture = this._texture

  if (!texture.baseTexture.hasLoaded) {
    return
  }

  const context = renderer.context
  const transform = this.worldTransform
  const resolution = renderer.resolution
  const baseTexture = texture.baseTexture
  const baseTextureResolution = baseTexture.resolution
  const modX = ((this.tilePosition.x / this.tileScale.x) % texture._frame.width) * baseTextureResolution
  const modY = ((this.tilePosition.y / this.tileScale.y) % texture._frame.height) * baseTextureResolution

  // 创建平铺 pattern
  if (!this._canvasPattern) {
    const tempCanvas = new CanvasRenderTarget(texture._frame.width, texture._frame.height, baseTextureResolution)

    // 染色
    if (this.tint !== 0xffffff) {
      if (this.cachedTint !== this.tint) {
        this.cachedTint = this.tint
        this.tintedTexture = CanvasTinter.getTintedTexture(this, this.tint) as HTMLCanvasElement
      }
      tempCanvas.context.drawImage(this.tintedTexture as HTMLCanvasElement, 0, 0)
    } else {
      tempCanvas.context.drawImage(
        baseTexture.source as CanvasImageSource,
        -texture._frame.x * baseTextureResolution,
        -texture._frame.y * baseTextureResolution,
      )
    }
    this._canvasPattern = tempCanvas.context.createPattern(tempCanvas.canvas, 'repeat')
  }

  context.globalAlpha = this.worldAlpha
  context.setTransform(
    transform.a * resolution,
    transform.b * resolution,
    transform.c * resolution,
    transform.d * resolution,
    transform.tx * resolution,
    transform.ty * resolution,
  )

  renderer.setBlendMode(this.blendMode)

  context.fillStyle = this._canvasPattern!

  context.scale(this.tileScale.x / baseTextureResolution, this.tileScale.y / baseTextureResolution)

  const anchorX = this.anchor.x * -this._width
  const anchorY = this.anchor.y * -this._height

  if (this.uvRespectAnchor) {
    context.translate(modX, modY)
    context.fillRect(-modX + anchorX, -modY + anchorY, (this._width / this.tileScale.x) * baseTextureResolution, (this._height / this.tileScale.y) * baseTextureResolution)
  } else {
    context.translate(modX + anchorX, modY + anchorY)
    context.fillRect(-modX, -modY, (this._width / this.tileScale.x) * baseTextureResolution, (this._height / this.tileScale.y) * baseTextureResolution)
  }
}

TilingSprite.prototype._calculateBounds = function (this: TilingSprite): void {
  const minX = this._width * -this._anchor._x
  const minY = this._height * -this._anchor._y
  const maxX = this._width * (1 - this._anchor._x)
  const maxY = this._height * (1 - this._anchor._y)

  this._bounds.addFrame(this.transform, minX, minY, maxX, maxY)
}

TilingSprite.prototype.getLocalBounds = function (this: TilingSprite, rect?: RectangleType): RectangleType {
  if (this.children.length === 0) {
    this._bounds.minX = this._width * -this._anchor._x
    this._bounds.minY = this._height * -this._anchor._y
    this._bounds.maxX = this._width * (1 - this._anchor._x)
    // 原版此处用 _anchor._x（忠实保留）
    this._bounds.maxY = this._height * (1 - this._anchor._x)

    if (!rect) {
      if (!this._localBoundsRect) {
        this._localBoundsRect = new Rectangle()
      }

      rect = this._localBoundsRect
    }

    return this._bounds.getRectangle(rect)
  }

  return Sprite.prototype.getLocalBounds.call(this, rect)
}

TilingSprite.prototype.containsPoint = function (this: TilingSprite, point: PointType): boolean {
  this.worldTransform.applyInverse(point, tempPoint)

  const width = this._width
  const height = this._height
  const x1 = -width * this.anchor._x

  if (tempPoint.x >= x1 && tempPoint.x < x1 + width) {
    const y1 = -height * this.anchor._y

    if (tempPoint.y >= y1 && tempPoint.y < y1 + height) {
      return true
    }
  }

  return false
}

TilingSprite.prototype.destroy = function (this: TilingSprite, options?: DestroyOptions | boolean): void {
  Sprite.prototype.destroy.call(this, options)

  this.tileTransform = null as unknown as TransformStaticType
  this.uvTransform = null as unknown as TextureTransformType
}

TilingSprite.from = function (source: string | TextureSource | BaseTextureType | TextureType, width?: number, height?: number): TilingSprite {
  return new TilingSprite(Texture.from(source), width, height)
}

TilingSprite.fromFrame = function (frameId: string, width?: number, height?: number): TilingSprite {
  const texture = TextureCache[frameId] as TextureType | undefined

  if (!texture) {
    throw new Error('The frameId "' + frameId + '" does not exist in the texture cache ' + this)
  }

  return new TilingSprite(texture, width, height)
}

TilingSprite.fromImage = function (imageId: string, width?: number, height?: number, crossorigin?: boolean | string, scaleMode?: number): TilingSprite {
  return new TilingSprite(Texture.fromImage(imageId, crossorigin, scaleMode), width, height)
}

Object.defineProperty(TilingSprite.prototype, 'clampMargin', {
  enumerable: true,
  configurable: true,
  get(this: TilingSprite): number {
    return this.uvTransform.clampMargin
  },
  set(this: TilingSprite, value: number) {
    this.uvTransform.clampMargin = value
    this.uvTransform.update(true)
  },
})

Object.defineProperty(TilingSprite.prototype, 'tileScale', {
  enumerable: true,
  configurable: true,
  get(this: TilingSprite): PointType | import('../math/ObservablePoint').ObservablePoint {
    return this.tileTransform.scale
  },
  set(this: TilingSprite, value: PointType) {
    this.tileTransform.scale.copy(value)
  },
})

Object.defineProperty(TilingSprite.prototype, 'tilePosition', {
  enumerable: true,
  configurable: true,
  get(this: TilingSprite): PointType | import('../math/ObservablePoint').ObservablePoint {
    return this.tileTransform.position
  },
  set(this: TilingSprite, value: PointType) {
    this.tileTransform.position.copy(value)
  },
})

Object.defineProperty(TilingSprite.prototype, 'width', {
  enumerable: true,
  configurable: true,
  get(this: TilingSprite): number {
    return this._width
  },
  set(this: TilingSprite, value: number) {
    this._width = value
  },
})

Object.defineProperty(TilingSprite.prototype, 'height', {
  enumerable: true,
  configurable: true,
  get(this: TilingSprite): number {
    return this._height
  },
  set(this: TilingSprite, value: number) {
    this._height = value
  },
})