/**
 * PIXI.CanvasSpriteRenderer —— Canvas 精灵渲染插件（对照 pixi.js 21291-21399 行）
 *
 * PIXI 语义（anchor/trim/rotate/tint/roundPixels）在本层计算，
 * 实际 setTransform + drawImage 委托 cocos2d 后端（backend.drawSprite）。
 * 注册为 CanvasRenderer 'sprite' 插件；pixi-picture 亦以本类注册 'picture'。
 */
import { SCALE_MODES } from '../../const'
import { GroupD8, Matrix } from '../../math'
import type { Sprite as SpriteType } from '../../display/Sprite'
import { CanvasTinter } from '../../utils/CanvasTinter'
import { Cocos2dBackend } from '../../backend/cocos2d'
import { CanvasRenderer } from './CanvasRenderer'
import type { CanvasRenderer as CanvasRendererType } from './CanvasRenderer'

const canvasRenderWorldTransform = new Matrix()

export interface CanvasSpriteRenderer {
  renderer: CanvasRendererType
  render(sprite: SpriteType): void
  destroy(): void
}

export interface CanvasSpriteRendererConstructor {
  new (renderer: CanvasRendererType): CanvasSpriteRenderer
  (renderer: CanvasRendererType): void
  prototype: CanvasSpriteRenderer
}

export const CanvasSpriteRenderer = function (this: CanvasSpriteRenderer, renderer: CanvasRendererType) {
  this.renderer = renderer
} as CanvasSpriteRendererConstructor

CanvasSpriteRenderer.prototype.render = function (this: CanvasSpriteRenderer, sprite: SpriteType): void {
  const texture = sprite._texture
  const renderer = this.renderer

  const width = texture._frame.width
  const height = texture._frame.height

  let wt = sprite.transform.worldTransform
  let dx = 0
  let dy = 0

  if (texture.orig.width <= 0 || texture.orig.height <= 0 || !texture.baseTexture.source) {
    return
  }

  renderer.setBlendMode(sprite.blendMode)

  // 忽略空源
  if (texture.valid) {
    const context = renderer.context

    context.globalAlpha = sprite.worldAlpha

    // 平滑设置
    const smoothingEnabled = texture.baseTexture.scaleMode === SCALE_MODES.LINEAR

    if (renderer.smoothProperty && (context as unknown as Record<string, unknown>)[renderer.smoothProperty] !== smoothingEnabled) {
      ;(context as unknown as Record<string, unknown>)[renderer.smoothProperty] = smoothingEnabled
    }

    if (texture.trim) {
      dx = texture.trim.width / 2 + texture.trim.x - sprite.anchor.x * texture.orig.width
      dy = texture.trim.height / 2 + texture.trim.y - sprite.anchor.y * texture.orig.height
    } else {
      dx = (0.5 - sprite.anchor.x) * texture.orig.width
      dy = (0.5 - sprite.anchor.y) * texture.orig.height
    }

    if (texture.rotate) {
      wt.copy(canvasRenderWorldTransform)
      wt = canvasRenderWorldTransform
      GroupD8.matrixAppendRotationInv(wt, texture.rotate, dx, dy)
      // anchor 已折算，置零
      dx = 0
      dy = 0
    }

    dx -= width / 2
    dy -= height / 2

    // 染色（PIXI CanvasTinter 语义）
    let source: CanvasImageSource = texture.baseTexture.source as CanvasImageSource
    let frameX = texture._frame.x
    let frameY = texture._frame.y

    if (sprite.tint !== 0xffffff) {
      const tinted = sprite.tintedTexture as (HTMLCanvasElement & { tintId?: number }) | undefined

      if (sprite.cachedTint !== sprite.tint || !tinted || tinted.tintId !== sprite._texture._updateID) {
        sprite.cachedTint = sprite.tint
        sprite.tintedTexture = CanvasTinter.getTintedTexture(sprite, sprite.tint) as HTMLCanvasElement
      }

      source = sprite.tintedTexture as HTMLCanvasElement
      frameX = 0
      frameY = 0
    }

    // 委托 cocos2d 后端绘制（y 翻转/分辨率桥接在后端完成）
    Cocos2dBackend.drawSprite(context, {
      source,
      frameX,
      frameY,
      frameWidth: width,
      frameHeight: height,
      baseResolution: texture.baseTexture.resolution,
      worldTransform: wt,
      dx,
      dy,
      resolution: renderer.resolution,
      alpha: sprite.worldAlpha,
      blendMode: renderer.blendModes![sprite.blendMode] as string,
      roundPixels: renderer.roundPixels,
    })
  }
}

CanvasSpriteRenderer.prototype.destroy = function (this: CanvasSpriteRenderer): void {
  this.renderer = null as unknown as CanvasRendererType
}

// 注册为 CanvasRenderer 'sprite' 插件（pixi-picture 亦以本类注册 'picture'）
CanvasRenderer.registerPlugin('sprite', CanvasSpriteRenderer as never)