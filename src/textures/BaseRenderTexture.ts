/**
 * PIXI.BaseRenderTexture —— 离屏渲染基础纹理（对照 pixi.js 24111-24206 行）
 *
 * pixi-picture 直接 new PIXI.BaseRenderTexture(1024,1024) 并 resize；
 * _glRenderTargets/_canvasRenderTarget 由渲染器填充（M6/M7）。
 */
import { settings } from '../settings'
import { BaseTexture } from './BaseTexture'
import type { BaseTexture as BaseTextureType } from './BaseTexture'

export interface BaseRenderTexture extends BaseTextureType {
  _glRenderTargets: Record<number, unknown>
  _canvasRenderTarget: unknown | null
  valid: boolean
  renderer?: unknown
  resize(width: number, height: number): void
}

export interface BaseRenderTextureConstructor {
  new (width?: number, height?: number, scaleMode?: number, resolution?: number): BaseRenderTexture
  (width?: number, height?: number, scaleMode?: number, resolution?: number): void
  prototype: BaseRenderTexture
}

export const BaseRenderTexture = function (
  this: BaseRenderTexture,
  width = 100,
  height = 100,
  scaleMode?: number,
  resolution?: number,
) {
  BaseTexture.call(this, null, scaleMode)

  this.resolution = resolution || settings.RESOLUTION

  this.width = width
  this.height = height

  this.realWidth = this.width * this.resolution
  this.realHeight = this.height * this.resolution

  this.scaleMode = scaleMode !== undefined ? scaleMode : settings.SCALE_MODE
  this.hasLoaded = true

  this._glRenderTargets = {}
  this._canvasRenderTarget = null

  this.valid = false
} as BaseRenderTextureConstructor

BaseRenderTexture.prototype = Object.create(BaseTexture.prototype)
BaseRenderTexture.prototype.constructor = BaseRenderTexture

BaseRenderTexture.prototype.resize = function (this: BaseRenderTexture, width: number, height: number): void {
  if (width === this.width && height === this.height) {
    return
  }

  this.valid = width > 0 && height > 0

  this.width = width
  this.height = height

  this.realWidth = this.width * this.resolution
  this.realHeight = this.height * this.resolution

  if (!this.valid) {
    return
  }

  this.emit('update', this)
}

BaseRenderTexture.prototype.destroy = function (this: BaseRenderTexture): void {
  BaseTexture.prototype.destroy.call(this)
  this.renderer = null
}