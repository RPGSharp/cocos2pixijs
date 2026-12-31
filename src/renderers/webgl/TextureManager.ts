/**
 * PIXI.TextureManager —— 纹理管理（对照 pixi.js 16924-17140 行）
 *
 * updateTexture：hasLoaded 短路；RenderTexture 走 RenderTarget；
 * 普通纹理 GLTexture 预乘上传；wrap/mipmap/scaleMode 仅首次设置；
 * 监听 update/dispose 事件。保留库调用 textureManager.updateTexture(rt)。
 */
import { SCALE_MODES, WRAP_MODES } from '../../const'
import { GLTexture } from '../../glCore/GLTexture'
import type { GLTexture as GLTextureType } from '../../glCore/GLTexture'
import type { BaseTexture as BaseTextureType } from '../../textures/BaseTexture'
import { removeItems } from '../../utils'
import { RenderTarget } from './RenderTarget'
import type { WebGLRenderer as WebGLRendererType } from './WebGLRenderer'

export interface TextureManager {
  renderer: WebGLRendererType
  gl: WebGLRenderingContext
  _managedTextures: BaseTextureType[]
  bindTexture(): void
  getTexture(): void
  updateTexture(texture: BaseTextureType, location?: number): GLTextureType | null
  destroyTexture(texture: BaseTextureType, skipRemove?: boolean): void
  removeAll(): void
  destroy(): void
}

export interface TextureManagerConstructor {
  new (renderer: WebGLRendererType): TextureManager
  (renderer: WebGLRendererType): void
  prototype: TextureManager
}

export const TextureManager = function (this: TextureManager, renderer: WebGLRendererType) {
  this.renderer = renderer
  this.gl = renderer.gl
  this._managedTextures = []
} as TextureManagerConstructor

TextureManager.prototype.bindTexture = function (this: TextureManager): void {
  /* 空 */
}

TextureManager.prototype.getTexture = function (this: TextureManager): void {
  /* 空 */
}

TextureManager.prototype.updateTexture = function (this: TextureManager, texture: BaseTextureType, location?: number): GLTextureType | null {
  const gl = this.gl

  const isRenderTexture = !!texture._glRenderTargets

  if (!texture.hasLoaded) {
    return null
  }

  const boundTextures = this.renderer.boundTextures

  // location 未定义时（事件触发）查找已绑定槽位
  if (location === undefined) {
    location = 0

    for (let i = 0; i < boundTextures.length; ++i) {
      if (boundTextures[i] === texture) {
        location = i
        break
      }
    }
  }

  boundTextures[location] = texture

  gl.activeTexture(gl.TEXTURE0 + location)

  let glTexture = texture._glTextures[this.renderer.CONTEXT_UID] as GLTextureType | undefined

  if (!glTexture) {
    if (isRenderTexture) {
      const renderTarget = new RenderTarget(this.gl, texture.width, texture.height, texture.scaleMode, texture.resolution)

      renderTarget.resize(texture.width, texture.height)
      texture._glRenderTargets![this.renderer.CONTEXT_UID] = renderTarget
      glTexture = renderTarget.texture!
    } else {
      glTexture = new GLTexture(gl)
      glTexture.bind(location)
      glTexture.premultiplyAlpha = true
      glTexture.upload(texture.source as TexImageSource)
    }

    texture._glTextures[this.renderer.CONTEXT_UID] = glTexture

    texture.on('update', this.updateTexture, this)
    texture.on('dispose', this.destroyTexture, this)

    this._managedTextures.push(texture)

    if (texture.isPowerOfTwo) {
      if (texture.mipmap) {
        glTexture.enableMipmap()
      }

      if (texture.wrapMode === WRAP_MODES.CLAMP) {
        glTexture.enableWrapClamp()
      } else if (texture.wrapMode === WRAP_MODES.REPEAT) {
        glTexture.enableWrapRepeat()
      } else {
        glTexture.enableWrapMirrorRepeat()
      }
    } else {
      glTexture.enableWrapClamp()
    }

    if (texture.scaleMode === SCALE_MODES.NEAREST) {
      glTexture.enableNearestScaling()
    } else {
      glTexture.enableLinearScaling()
    }
  } else if (isRenderTexture) {
    ;(texture._glRenderTargets![this.renderer.CONTEXT_UID] as RenderTarget).resize(texture.width, texture.height)
  } else {
    glTexture.upload(texture.source as TexImageSource)
  }

  return glTexture
}

TextureManager.prototype.destroyTexture = function (this: TextureManager, texture: BaseTextureType, skipRemove?: boolean): void {
  texture = (texture as unknown as { baseTexture?: BaseTextureType }).baseTexture || texture

  if (!texture.hasLoaded) {
    return
  }

  const uid = this.renderer.CONTEXT_UID
  const glTextures = texture._glTextures
  const glRenderTargets = texture._glRenderTargets

  if (glTextures[uid]) {
    this.renderer.unbindTexture(texture)

    ;(glTextures[uid] as GLTextureType).destroy()
    texture.off('update', this.updateTexture, this)
    texture.off('dispose', this.destroyTexture, this)

    delete glTextures[uid]

    if (!skipRemove) {
      const i = this._managedTextures.indexOf(texture)

      if (i !== -1) {
        removeItems(this._managedTextures, i, 1)
      }
    }
  }

  if (glRenderTargets && glRenderTargets[uid]) {
    ;(glRenderTargets[uid] as RenderTarget).destroy()
    delete glRenderTargets[uid]
  }
}

TextureManager.prototype.removeAll = function (this: TextureManager): void {
  for (let i = 0; i < this._managedTextures.length; ++i) {
    const texture = this._managedTextures[i]

    if (texture._glTextures[this.renderer.CONTEXT_UID]) {
      delete texture._glTextures[this.renderer.CONTEXT_UID]
    }
  }
}

TextureManager.prototype.destroy = function (this: TextureManager): void {
  for (let i = 0; i < this._managedTextures.length; ++i) {
    const texture = this._managedTextures[i]

    this.destroyTexture(texture, true)

    texture.off('update', this.updateTexture, this)
    texture.off('dispose', this.destroyTexture, this)
  }

  this._managedTextures = null as unknown as BaseTextureType[]
}