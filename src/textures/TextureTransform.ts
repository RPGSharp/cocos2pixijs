/**
 * PIXI.TextureTransform —— 纹理 UV 变换（对照 pixi.js 30698-30829 行）
 *
 * pixi-picture 的 PictureTilingSprite 依赖 mapCoord/uClampFrame/uClampOffset；
 * TilingSprite 的 uvTransform 即本类实例。
 */
import { Matrix } from '../math/Matrix'
import type { Matrix as MatrixType } from '../math/Matrix'
import type { Texture as TextureType } from './Texture'

const tempMat = new Matrix()

export interface TextureTransform {
  _texture: TextureType
  mapCoord: MatrixType
  uClampFrame: Float32Array
  uClampOffset: Float32Array
  _lastTextureID: number
  clampOffset: number
  clampMargin: number
  texture: TextureType
  multiplyUvs(uvs: Float32Array, out?: Float32Array): Float32Array
  update(forceUpdate?: boolean): boolean
}

export interface TextureTransformConstructor {
  new (texture: TextureType, clampMargin?: number): TextureTransform
  (texture: TextureType, clampMargin?: number): void
  prototype: TextureTransform
}

export const TextureTransform = function (this: TextureTransform, texture: TextureType, clampMargin?: number) {
  this._texture = texture

  this.mapCoord = new Matrix()
  this.uClampFrame = new Float32Array(4)
  this.uClampOffset = new Float32Array(2)

  this._lastTextureID = -1

  this.clampOffset = 0
  this.clampMargin = typeof clampMargin === 'undefined' ? 0.5 : clampMargin
} as TextureTransformConstructor

TextureTransform.prototype.multiplyUvs = function (this: TextureTransform, uvs: Float32Array, out?: Float32Array): Float32Array {
  if (out === undefined) {
    out = uvs
  }

  const mat = this.mapCoord

  for (let i = 0; i < uvs.length; i += 2) {
    const x = uvs[i]
    const y = uvs[i + 1]

    out[i] = x * mat.a + y * mat.c + mat.tx
    out[i + 1] = x * mat.b + y * mat.d + mat.ty
  }

  return out
}

TextureTransform.prototype.update = function (this: TextureTransform, forceUpdate?: boolean): boolean {
  const tex = this._texture

  if (!tex || !tex.valid) {
    return false
  }

  if (!forceUpdate && this._lastTextureID === tex._updateID) {
    return false
  }

  this._lastTextureID = tex._updateID

  const uvs = tex._uvs!

  this.mapCoord.set(uvs.x1 - uvs.x0, uvs.y1 - uvs.y0, uvs.x3 - uvs.x0, uvs.y3 - uvs.y0, uvs.x0, uvs.y0)

  const orig = tex.orig
  const trim = tex.trim

  if (trim) {
    tempMat.set(orig.width / trim.width, 0, 0, orig.height / trim.height, -trim.x / trim.width, -trim.y / trim.height)
    this.mapCoord.append(tempMat)
  }

  const texBase = tex.baseTexture
  const frame = this.uClampFrame
  const margin = this.clampMargin / texBase.resolution
  const offset = this.clampOffset

  frame[0] = (tex._frame.x + margin + offset) / texBase.width
  frame[1] = (tex._frame.y + margin + offset) / texBase.height
  frame[2] = (tex._frame.x + tex._frame.width - margin + offset) / texBase.width
  frame[3] = (tex._frame.y + tex._frame.height - margin + offset) / texBase.height
  this.uClampOffset[0] = offset / texBase.realWidth
  this.uClampOffset[1] = offset / texBase.realHeight

  return true
}

Object.defineProperty(TextureTransform.prototype, 'texture', {
  enumerable: true,
  configurable: true,
  get(this: TextureTransform): TextureType {
    return this._texture
  },
  set(this: TextureTransform, value: TextureType) {
    this._texture = value
    this._lastTextureID = -1
  },
})