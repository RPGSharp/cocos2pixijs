/**
 * PIXI.SpriteMaskFilter —— 精灵遮罩滤镜（对照 pixi.js 18603-18643 行）
 */
import { Matrix } from '../math/Matrix'
import type { Matrix as MatrixType } from '../math/Matrix'
import type { Sprite as SpriteType } from '../display/Sprite'
import { Filter } from './Filter'
import type { Filter as FilterType } from './Filter'
import type { FilterManager as FilterManagerType } from '../renderers/webgl/FilterManager'
import type { RenderTarget as RenderTargetType } from '../renderers/webgl/RenderTarget'

const MASK_VERT =
  'attribute vec2 aVertexPosition;\r\nattribute vec2 aTextureCoord;\r\n\r\nuniform mat3 projectionMatrix;\r\nuniform mat3 otherMatrix;\r\n\r\nvarying vec2 vMaskCoord;\r\nvarying vec2 vTextureCoord;\r\n\r\nvoid main(void)\r\n{\r\n    gl_Position = vec4((projectionMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);\r\n\r\n    vTextureCoord = aTextureCoord;\r\n    vMaskCoord = ( otherMatrix * vec3( aTextureCoord, 1.0)  ).xy;\r\n}\r\n'

const MASK_FRAG =
  'varying vec2 vMaskCoord;\r\nvarying vec2 vTextureCoord;\r\n\r\nuniform sampler2D uSampler;\r\nuniform float alpha;\r\nuniform sampler2D mask;\r\n\r\nvoid main(void)\r\n{\r\n    // check clip! this will stop the mask bleeding out from the edges\r\n    vec2 text = abs( vMaskCoord - 0.5 );\r\n    text = step(0.5, text);\r\n\r\n    float clip = 1.0 - max(text.y, text.x);\r\n    vec4 original = texture2D(uSampler, vTextureCoord);\r\n    vec4 masky = texture2D(mask, vMaskCoord);\r\n\r\n    original *= (masky.r * masky.a * alpha * clip);\r\n\r\n    gl_FragColor = original;\r\n}\r\n'

export interface SpriteMaskFilter extends FilterType {
  maskSprite: SpriteType
  maskMatrix: MatrixType
  apply(filterManager: FilterManagerType, input: unknown, output: unknown, clear?: boolean, currentState?: unknown): void
}

export interface SpriteMaskFilterConstructor {
  new (sprite: SpriteType): SpriteMaskFilter
  (sprite: SpriteType): void
  prototype: SpriteMaskFilter
}

export const SpriteMaskFilter = function (this: SpriteMaskFilter, sprite: SpriteType) {
  const maskMatrix = new Matrix()

  Filter.call(this, MASK_VERT, MASK_FRAG)

  sprite.renderable = false

  this.maskSprite = sprite
  this.maskMatrix = maskMatrix
} as SpriteMaskFilterConstructor

SpriteMaskFilter.prototype = Object.create(Filter.prototype)
SpriteMaskFilter.prototype.constructor = SpriteMaskFilter

SpriteMaskFilter.prototype.apply = function (this: SpriteMaskFilter, filterManager: FilterManagerType, input: unknown, output: unknown): void {
  const maskSprite = this.maskSprite

  this.uniforms.mask = maskSprite._texture
  this.uniforms.otherMatrix = filterManager.calculateSpriteMatrix(this.maskMatrix, maskSprite)
  this.uniforms.alpha = maskSprite.worldAlpha

  filterManager.applyFilter(this, input as RenderTargetType, output as RenderTargetType)
}