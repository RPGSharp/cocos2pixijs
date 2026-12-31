/**
 * PIXI.filters.NoiseFilter —— 噪点滤镜（对照 pixi.js 33418-33480 行）
 *
 * noise 缺省 0.5、seed 缺省 Math.random()；
 * 片元用 rand(gl_FragCoord.xy * uSeed) 生成逐像素随机差值，
 * 先 un-premultiply 再叠加噪点、最后重新 premultiply（issue #3539 同款处理）。
 * noise/seed 均通过 uniforms.uNoise/uSeed 读写。
 */
import { Filter } from './Filter'
import type { Filter as FilterType } from './Filter'

const NOISE_VERTEX_SRC =
  'attribute vec2 aVertexPosition;\r\nattribute vec2 aTextureCoord;\r\n\r\nuniform mat3 projectionMatrix;\r\n\r\nvarying vec2 vTextureCoord;\r\n\r\nvoid main(void)\r\n{\r\n    gl_Position = vec4((projectionMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);\r\n    vTextureCoord = aTextureCoord;\r\n}'

const NOISE_FRAGMENT_SRC =
  'precision highp float;\r\n\r\nvarying vec2 vTextureCoord;\r\nvarying vec4 vColor;\r\n\r\nuniform float uNoise;\r\nuniform float uSeed;\r\nuniform sampler2D uSampler;\r\n\r\nfloat rand(vec2 co)\r\n{\r\n    return fract(sin(dot(co.xy, vec2(12.9898, 78.233))) * 43758.5453);\r\n}\r\n\r\nvoid main()\r\n{\r\n    vec4 color = texture2D(uSampler, vTextureCoord);\r\n    float randomValue = rand(gl_FragCoord.xy * uSeed);\r\n    float diff = (randomValue - 0.5) * uNoise;\r\n\r\n    // Un-premultiply alpha before applying the color matrix. See issue #3539.\r\n    if (color.a > 0.0) {\r\n        color.rgb /= color.a;\r\n    }\r\n\r\n    color.r += diff;\r\n    color.g += diff;\r\n    color.b += diff;\r\n\r\n    // Premultiply alpha again.\r\n    color.rgb *= color.a;\r\n\r\n    gl_FragColor = color;\r\n}\r\n'

export interface NoiseFilter extends FilterType {
  noise: number
  seed: number
}

export interface NoiseFilterConstructor {
  new (noise?: number, seed?: number): NoiseFilter
  (noise?: number, seed?: number): void
  prototype: NoiseFilter
}

export const NoiseFilter = function (this: NoiseFilter, noise = 0.5, seed = Math.random()) {
  Filter.call(this, NOISE_VERTEX_SRC, NOISE_FRAGMENT_SRC)

  this.noise = noise
  this.seed = seed
} as NoiseFilterConstructor

NoiseFilter.prototype = Object.create(Filter.prototype)
NoiseFilter.prototype.constructor = NoiseFilter

Object.defineProperty(NoiseFilter.prototype, 'noise', {
  enumerable: true,
  configurable: true,
  get(this: NoiseFilter): number {
    return this.uniforms.uNoise as number
  },
  set(this: NoiseFilter, value: number) {
    this.uniforms.uNoise = value
  },
})

Object.defineProperty(NoiseFilter.prototype, 'seed', {
  enumerable: true,
  configurable: true,
  get(this: NoiseFilter): number {
    return this.uniforms.uSeed as number
  },
  set(this: NoiseFilter, value: number) {
    this.uniforms.uSeed = value
  },
})