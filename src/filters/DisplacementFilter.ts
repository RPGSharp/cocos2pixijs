/**
 * PIXI.filters.DisplacementFilter —— 位移贴图滤镜（对照 pixi.js 33174-33250 行）
 *
 * 关键语义：
 * - 构造即把 maskSprite.renderable 置 false（贴图精灵不参与正常绘制）；
 * - uniforms.mapSampler = sprite._texture、filterMatrix = maskMatrix、scale = {x:1,y:1}；
 * - scale 参数 null/undefined → 20；this.scale = new Point(scale, scale)；
 * - apply：ratio = 1/output.destinationFrame.width * (output.size.width/input.size.width)，
 *   filterMatrix 由 filterManager.calculateSpriteMatrix 计算，
 *   uniforms.scale = this.scale * ratio；片元用 filterClamp 夹取采样坐标。
 */
import { Matrix } from '../math/Matrix'
import type { Matrix as MatrixType } from '../math/Matrix'
import { Point } from '../math/Point'
import type { Point as PointType } from '../math/Point'
import type { Sprite as SpriteType } from '../display/Sprite'
import type { Texture as TextureType } from '../textures/Texture'
import { Filter } from './Filter'
import type { Filter as FilterType, FilterManagerLike } from './Filter'
import type { RenderTarget as RenderTargetType } from '../renderers/webgl/RenderTarget'

const DISPLACEMENT_VERTEX_SRC =
  'attribute vec2 aVertexPosition;\r\nattribute vec2 aTextureCoord;\r\n\r\nuniform mat3 projectionMatrix;\r\nuniform mat3 filterMatrix;\r\n\r\nvarying vec2 vTextureCoord;\r\nvarying vec2 vFilterCoord;\r\n\r\nvoid main(void)\r\n{\r\n   gl_Position = vec4((projectionMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);\r\n   vFilterCoord = ( filterMatrix * vec3( aTextureCoord, 1.0)  ).xy;\r\n   vTextureCoord = aTextureCoord;\r\n}'

const DISPLACEMENT_FRAGMENT_SRC =
  'varying vec2 vFilterCoord;\r\nvarying vec2 vTextureCoord;\r\n\r\nuniform vec2 scale;\r\n\r\nuniform sampler2D uSampler;\r\nuniform sampler2D mapSampler;\r\n\r\nuniform vec4 filterClamp;\r\n\r\nvoid main(void)\r\n{\r\n   vec4 map =  texture2D(mapSampler, vFilterCoord);\r\n\r\n   map -= 0.5;\r\n   map.xy *= scale;\r\n\r\n   gl_FragColor = texture2D(uSampler, clamp(vec2(vTextureCoord.x + map.x, vTextureCoord.y + map.y), filterClamp.xy, filterClamp.zw));\r\n}\r\n'

export interface DisplacementFilter extends FilterType {
  maskSprite: SpriteType
  maskMatrix: MatrixType
  scale: PointType
  map: TextureType
  apply(filterManager: FilterManagerLike, input: RenderTargetType, output: RenderTargetType): void
}

export interface DisplacementFilterConstructor {
  new (sprite: SpriteType, scale?: number): DisplacementFilter
  (sprite: SpriteType, scale?: number): void
  prototype: DisplacementFilter
}

export const DisplacementFilter = function (this: DisplacementFilter, sprite: SpriteType, scale?: number) {
  const maskMatrix = new Matrix()

  sprite.renderable = false

  Filter.call(this, DISPLACEMENT_VERTEX_SRC, DISPLACEMENT_FRAGMENT_SRC)

  this.maskSprite = sprite
  this.maskMatrix = maskMatrix

  this.uniforms.mapSampler = sprite._texture
  this.uniforms.filterMatrix = maskMatrix
  this.uniforms.scale = { x: 1, y: 1 }

  if (scale === null || scale === undefined) {
    scale = 20
  }

  this.scale = new Point(scale, scale)
} as DisplacementFilterConstructor

DisplacementFilter.prototype = Object.create(Filter.prototype)
DisplacementFilter.prototype.constructor = DisplacementFilter

DisplacementFilter.prototype.apply = function (this: DisplacementFilter, filterManager: FilterManagerLike, input: RenderTargetType, output: RenderTargetType): void {
  const ratio = 1 / output.destinationFrame!.width * (output.size.width / input.size.width)

  this.uniforms.filterMatrix = filterManager.calculateSpriteMatrix(this.maskMatrix, this.maskSprite)
  ;(this.uniforms.scale as { x: number; y: number }).x = this.scale.x * ratio
  ;(this.uniforms.scale as { x: number; y: number }).y = this.scale.y * ratio

  // 绘制滤镜……
  filterManager.applyFilter(this, input, output)
}

Object.defineProperty(DisplacementFilter.prototype, 'map', {
  enumerable: true,
  configurable: true,
  get(this: DisplacementFilter): TextureType {
    return this.uniforms.mapSampler as TextureType
  },
  set(this: DisplacementFilter, value: TextureType) {
    this.uniforms.mapSampler = value
  },
})