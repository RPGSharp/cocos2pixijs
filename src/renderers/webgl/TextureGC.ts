/**
 * PIXI.TextureGarbageCollector —— 纹理 GC（对照 pixi.js 16801-16895 行）
 *
 * MV 设置 textureGC.maxIdle=1 并手动 run()。
 */
import { GC_MODES } from '../../const'
import { settings } from '../../settings'
import type { DisplayObject as DisplayObjectType } from '../../display/DisplayObject'
import type { BaseTexture as BaseTextureType } from '../../textures/BaseTexture'
import type { WebGLRenderer as WebGLRendererType } from './WebGLRenderer'

export interface TextureGarbageCollector {
  renderer: WebGLRendererType
  count: number
  checkCount: number
  maxIdle: number
  checkCountMax: number
  mode: number
  update(): void
  run(): void
  unload(displayObject: DisplayObjectType): void
}

export interface TextureGarbageCollectorConstructor {
  new (renderer: WebGLRendererType): TextureGarbageCollector
  (renderer: WebGLRendererType): void
  prototype: TextureGarbageCollector
}

export const TextureGarbageCollector = function (this: TextureGarbageCollector, renderer: WebGLRendererType) {
  this.renderer = renderer

  this.count = 0
  this.checkCount = 0
  this.maxIdle = settings.GC_MAX_IDLE
  this.checkCountMax = settings.GC_MAX_CHECK_COUNT
  this.mode = settings.GC_MODE
} as TextureGarbageCollectorConstructor

TextureGarbageCollector.prototype.update = function (this: TextureGarbageCollector): void {
  this.count++

  if (this.mode === GC_MODES.MANUAL) {
    return
  }

  this.checkCount++

  if (this.checkCount > this.checkCountMax) {
    this.checkCount = 0
    this.run()
  }
}

TextureGarbageCollector.prototype.run = function (this: TextureGarbageCollector): void {
  const tm = this.renderer.textureManager
  const managedTextures = tm._managedTextures
  let wasRemoved = false

  for (let i = 0; i < managedTextures.length; i++) {
    const texture = managedTextures[i]

    // 仅处理非生成纹理
    if (!texture._glRenderTargets && this.count - texture.touched > this.maxIdle) {
      tm.destroyTexture(texture, true)
      managedTextures[i] = null as unknown as BaseTextureType
      wasRemoved = true
    }
  }

  if (wasRemoved) {
    let j = 0

    for (let i = 0; i < managedTextures.length; i++) {
      if (managedTextures[i] !== null) {
        managedTextures[j++] = managedTextures[i]
      }
    }

    managedTextures.length = j
  }
}

TextureGarbageCollector.prototype.unload = function (this: TextureGarbageCollector, displayObject: DisplayObjectType): void {
  const tm = this.renderer.textureManager

  const texture = (displayObject as unknown as { _texture?: BaseTextureType })._texture

  if (texture && texture._glRenderTargets) {
    tm.destroyTexture(texture, true)
  }

  const children = (displayObject as unknown as { children: DisplayObjectType[] }).children

  for (let i = children.length - 1; i >= 0; i--) {
    this.unload(children[i])
  }
}