/**
 * PIXI.RenderTexture —— 离屏渲染纹理（对照 pixi.js 25120-25209 行）
 *
 * MV Bitmap.snap 依赖 RenderTexture.create 与 renderer.render(stage, rt)；
 * 保留旧式构造（renderer, width, height, ...）并告警。
 */
import type { Rectangle as RectangleType } from '../geometry/Rectangle'
import { BaseRenderTexture } from './BaseRenderTexture'
import type { BaseRenderTexture as BaseRenderTextureType } from './BaseRenderTexture'
import { Texture } from './Texture'
import type { Texture as TextureType } from './Texture'

export interface RenderTexture extends TextureType {
  legacyRenderer: unknown | null
  resize(width: number, height: number, doNotResizeBaseTexture?: boolean): void
}

export interface RenderTextureConstructor {
  new (baseRenderTexture: BaseRenderTextureType, frame?: RectangleType): RenderTexture
  (baseRenderTexture: BaseRenderTextureType, frame?: RectangleType): void
  prototype: RenderTexture
  create(width?: number, height?: number, scaleMode?: number, resolution?: number): RenderTexture
}

export const RenderTexture = function (
  this: RenderTexture,
  baseRenderTexture: BaseRenderTextureType,
  frame?: RectangleType,
  ...legacyArgs: unknown[]
) {
  // 旧式构造兼容：(renderer, width, height, scaleMode, resolution)
  let legacyRenderer: unknown | null = null

  if (!(baseRenderTexture instanceof BaseRenderTexture)) {
    const width = legacyArgs[0] as number
    const height = legacyArgs[1] as number
    const scaleMode = legacyArgs[2] as number | undefined
    const resolution = legacyArgs[3] as number | undefined

    console.warn('Please use RenderTexture.create(' + width + ', ' + height + ') instead of the ctor directly.')
    legacyRenderer = baseRenderTexture
    frame = undefined
    baseRenderTexture = new BaseRenderTexture(width, height, scaleMode, resolution)
  }

  Texture.call(this, baseRenderTexture, frame)

  this.legacyRenderer = legacyRenderer
  this.valid = true

  this._updateUvs()
} as RenderTextureConstructor

RenderTexture.prototype = Object.create(Texture.prototype)
RenderTexture.prototype.constructor = RenderTexture

RenderTexture.prototype.resize = function (
  this: RenderTexture,
  width: number,
  height: number,
  doNotResizeBaseTexture?: boolean,
): void {
  this.valid = width > 0 && height > 0

  this._frame.width = this.orig.width = width
  this._frame.height = this.orig.height = height

  if (!doNotResizeBaseTexture) {
    ;(this.baseTexture as BaseRenderTextureType).resize(width, height)
  }

  this._updateUvs()
}

RenderTexture.create = function (width?: number, height?: number, scaleMode?: number, resolution?: number): RenderTexture {
  return new RenderTexture(new BaseRenderTexture(width, height, scaleMode, resolution))
}