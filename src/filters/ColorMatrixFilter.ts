/**
 * PIXI.filters.ColorMatrixFilter —— 颜色矩阵滤镜（对照 pixi.js 32627-33120 行）
 *
 * MV ToneFilter 继承本类（hue/saturate/_loadMatrix/reset）；
 * 4x5 矩阵 GLSL（含 un-premultiply/premultiply 处理，issue #3539）。
 * canvas 渲染器不应用滤镜（MV canvas 色调走 ToneSprite）。
 */
import { Filter } from './Filter'
import type { Filter as FilterType } from './Filter'

const CM_VERTEX_SRC =
  'attribute vec2 aVertexPosition;\r\nattribute vec2 aTextureCoord;\r\n\r\nuniform mat3 projectionMatrix;\r\n\r\nvarying vec2 vTextureCoord;\r\n\r\nvoid main(void)\r\n{\r\n    gl_Position = vec4((projectionMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);\r\n    vTextureCoord = aTextureCoord;\r\n}'

const CM_FRAGMENT_SRC =
  'varying vec2 vTextureCoord;\r\nuniform sampler2D uSampler;\r\nuniform float m[20];\r\nuniform float uAlpha;\r\n\r\nvoid main(void)\r\n{\r\n    vec4 c = texture2D(uSampler, vTextureCoord);\r\n\r\n    if (uAlpha == 0.0) {\r\n        gl_FragColor = c;\r\n        return;\r\n    }\r\n\r\n    // Un-premultiply alpha before applying the color matrix. See issue #3539.\r\n    if (c.a > 0.0) {\r\n      c.rgb /= c.a;\r\n    }\r\n\r\n    vec4 result;\r\n\r\n    result.r = (m[0] * c.r);\r\n        result.r += (m[1] * c.g);\r\n        result.r += (m[2] * c.b);\r\n        result.r += (m[3] * c.a);\r\n        result.r += m[4];\r\n\r\n    result.g = (m[5] * c.r);\r\n        result.g += (m[6] * c.g);\r\n        result.g += (m[7] * c.b);\r\n        result.g += (m[8] * c.a);\r\n        result.g += m[9];\r\n\r\n    result.b = (m[10] * c.r);\r\n       result.b += (m[11] * c.g);\r\n       result.b += (m[12] * c.b);\r\n       result.b += (m[13] * c.a);\r\n       result.b += m[14];\r\n\r\n    result.a = (m[15] * c.r);\r\n       result.a += (m[16] * c.g);\r\n       result.a += (m[17] * c.b);\r\n       result.a += (m[18] * c.a);\r\n       result.a += m[19];\r\n\r\n    vec3 rgb = mix(c.rgb, result.rgb, uAlpha);\r\n\r\n    // Premultiply alpha again.\r\n    rgb *= result.a;\r\n\r\n    gl_FragColor = vec4(rgb, result.a);\r\n}\r\n'

export interface ColorMatrixFilter extends FilterType {
  alpha: number
  _loadMatrix(matrix: number[] | Float32Array, multiply?: boolean): void
  _multiply(out: number[] | Float32Array, a: number[] | Float32Array, b: number[] | Float32Array): number[] | Float32Array
  _colorMatrix(matrix: number[] | Float32Array): Float32Array
  brightness(b: number, multiply?: boolean): void
  greyscale(scale: number, multiply?: boolean): void
  blackAndWhite(multiply?: boolean): void
  hue(rotation: number, multiply?: boolean): void
  contrast(amount: number, multiply?: boolean): void
  saturate(amount?: number, multiply?: boolean): void
  desaturate(): void
  negative(multiply?: boolean): void
  sepia(multiply?: boolean): void
  technicolor(multiply?: boolean): void
  polaroid(multiply?: boolean): void
  toBGR(multiply?: boolean): void
  kodachrome(multiply?: boolean): void
  browni(multiply?: boolean): void
  vintage(multiply?: boolean): void
  reset(): void
}

export interface ColorMatrixFilterConstructor {
  new (): ColorMatrixFilter
  (): void
  prototype: ColorMatrixFilter
}

export const ColorMatrixFilter = function (this: ColorMatrixFilter) {
  Filter.call(this, CM_VERTEX_SRC, CM_FRAGMENT_SRC)

  this.uniforms.m = [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0]

  this.alpha = 1
} as ColorMatrixFilterConstructor

ColorMatrixFilter.prototype = Object.create(Filter.prototype)
ColorMatrixFilter.prototype.constructor = ColorMatrixFilter

ColorMatrixFilter.prototype._loadMatrix = function (this: ColorMatrixFilter, matrix: number[] | Float32Array, multiply = false): void {
  let newMatrix = matrix

  if (multiply) {
    this._multiply(newMatrix, this.uniforms.m as number[], matrix)
    newMatrix = this._colorMatrix(newMatrix)
  }

  this.uniforms.m = newMatrix
}

ColorMatrixFilter.prototype._multiply = function (
  this: ColorMatrixFilter,
  out: number[] | Float32Array,
  a: number[] | Float32Array,
  b: number[] | Float32Array,
): number[] | Float32Array {
  // Red
  out[0] = a[0] * b[0] + a[1] * b[5] + a[2] * b[10] + a[3] * b[15]
  out[1] = a[0] * b[1] + a[1] * b[6] + a[2] * b[11] + a[3] * b[16]
  out[2] = a[0] * b[2] + a[1] * b[7] + a[2] * b[12] + a[3] * b[17]
  out[3] = a[0] * b[3] + a[1] * b[8] + a[2] * b[13] + a[3] * b[18]
  out[4] = a[0] * b[4] + a[1] * b[9] + a[2] * b[14] + a[3] * b[19] + a[4]

  // Green
  out[5] = a[5] * b[0] + a[6] * b[5] + a[7] * b[10] + a[8] * b[15]
  out[6] = a[5] * b[1] + a[6] * b[6] + a[7] * b[11] + a[8] * b[16]
  out[7] = a[5] * b[2] + a[6] * b[7] + a[7] * b[12] + a[8] * b[17]
  out[8] = a[5] * b[3] + a[6] * b[8] + a[7] * b[13] + a[8] * b[18]
  out[9] = a[5] * b[4] + a[6] * b[9] + a[7] * b[14] + a[8] * b[19] + a[9]

  // Blue
  out[10] = a[10] * b[0] + a[11] * b[5] + a[12] * b[10] + a[13] * b[15]
  out[11] = a[10] * b[1] + a[11] * b[6] + a[12] * b[11] + a[13] * b[16]
  out[12] = a[10] * b[2] + a[11] * b[7] + a[12] * b[12] + a[13] * b[17]
  out[13] = a[10] * b[3] + a[11] * b[8] + a[12] * b[13] + a[13] * b[18]
  out[14] = a[10] * b[4] + a[11] * b[9] + a[12] * b[14] + a[13] * b[19] + a[14]

  // Alpha
  out[15] = a[15] * b[0] + a[16] * b[5] + a[17] * b[10] + a[18] * b[15]
  out[16] = a[15] * b[1] + a[16] * b[6] + a[17] * b[11] + a[18] * b[16]
  out[17] = a[15] * b[2] + a[16] * b[7] + a[17] * b[12] + a[18] * b[17]
  out[18] = a[15] * b[3] + a[16] * b[8] + a[17] * b[13] + a[18] * b[18]
  out[19] = a[15] * b[4] + a[16] * b[9] + a[17] * b[14] + a[18] * b[19] + a[19]

  return out
}

ColorMatrixFilter.prototype._colorMatrix = function (this: ColorMatrixFilter, matrix: number[] | Float32Array): Float32Array {
  const m = new Float32Array(matrix)

  m[4] /= 255
  m[9] /= 255
  m[14] /= 255
  m[19] /= 255

  return m
}

ColorMatrixFilter.prototype.brightness = function (this: ColorMatrixFilter, b: number, multiply?: boolean): void {
  const matrix = [b, 0, 0, 0, 0, 0, b, 0, 0, 0, 0, 0, b, 0, 0, 0, 0, 0, 1, 0]

  this._loadMatrix(matrix, multiply)
}

ColorMatrixFilter.prototype.greyscale = function (this: ColorMatrixFilter, scale: number, multiply?: boolean): void {
  const matrix = [scale, scale, scale, 0, 0, scale, scale, scale, 0, 0, scale, scale, scale, 0, 0, 0, 0, 0, 1, 0]

  this._loadMatrix(matrix, multiply)
}

ColorMatrixFilter.prototype.blackAndWhite = function (this: ColorMatrixFilter, multiply?: boolean): void {
  const matrix = [0.3, 0.6, 0.1, 0, 0, 0.3, 0.6, 0.1, 0, 0, 0.3, 0.6, 0.1, 0, 0, 0, 0, 0, 1, 0]

  this._loadMatrix(matrix, multiply)
}

ColorMatrixFilter.prototype.hue = function (this: ColorMatrixFilter, rotation: number, multiply?: boolean): void {
  rotation = ((rotation || 0) / 180) * Math.PI

  const cosR = Math.cos(rotation)
  const sinR = Math.sin(rotation)
  const sqrt = Math.sqrt

  const w = 1 / 3
  const sqrW = sqrt(w)

  const a00 = cosR + (1.0 - cosR) * w
  const a01 = w * (1.0 - cosR) - sqrW * sinR
  const a02 = w * (1.0 - cosR) + sqrW * sinR

  const a10 = w * (1.0 - cosR) + sqrW * sinR
  const a11 = cosR + w * (1.0 - cosR)
  const a12 = w * (1.0 - cosR) - sqrW * sinR

  const a20 = w * (1.0 - cosR) - sqrW * sinR
  const a21 = w * (1.0 - cosR) + sqrW * sinR
  const a22 = cosR + w * (1.0 - cosR)

  const matrix = [a00, a01, a02, 0, 0, a10, a11, a12, 0, 0, a20, a21, a22, 0, 0, 0, 0, 0, 1, 0]

  this._loadMatrix(matrix, multiply)
}

ColorMatrixFilter.prototype.contrast = function (this: ColorMatrixFilter, amount: number, multiply?: boolean): void {
  const v = (amount || 0) + 1
  const o = -0.5 * (v - 1)

  const matrix = [v, 0, 0, 0, o, 0, v, 0, 0, o, 0, 0, v, 0, o, 0, 0, 0, 1, 0]

  this._loadMatrix(matrix, multiply)
}

ColorMatrixFilter.prototype.saturate = function (this: ColorMatrixFilter, amount = 0, multiply?: boolean): void {
  const x = (amount * 2) / 3 + 1
  const y = (x - 1) * -0.5

  const matrix = [x, y, y, 0, 0, y, x, y, 0, 0, y, y, x, 0, 0, 0, 0, 0, 1, 0]

  this._loadMatrix(matrix, multiply)
}

ColorMatrixFilter.prototype.desaturate = function (this: ColorMatrixFilter): void {
  this.saturate(-1)
}

ColorMatrixFilter.prototype.negative = function (this: ColorMatrixFilter, multiply?: boolean): void {
  const matrix = [0, 1, 1, 0, 0, 1, 0, 1, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 1, 0]

  this._loadMatrix(matrix, multiply)
}

ColorMatrixFilter.prototype.sepia = function (this: ColorMatrixFilter, multiply?: boolean): void {
  const matrix = [0.393, 0.7689999, 0.18899999, 0, 0, 0.349, 0.6859999, 0.16799999, 0, 0, 0.272, 0.5339999, 0.13099999, 0, 0, 0, 0, 0, 1, 0]

  this._loadMatrix(matrix, multiply)
}

ColorMatrixFilter.prototype.technicolor = function (this: ColorMatrixFilter, multiply?: boolean): void {
  const matrix = [1.9125277891456083, -0.8545344976951645, -0.09155508482755585, 0, 11.793603434377337, -0.3087833385928097, 1.7658908555458428, -0.10601743074722245, 0, -70.35205161461398, -0.231103377548616, -0.7501899197440212, 1.847597816108189, 0, 30.950940869491138, 0, 0, 0, 1, 0]

  this._loadMatrix(matrix, multiply)
}

ColorMatrixFilter.prototype.polaroid = function (this: ColorMatrixFilter, multiply?: boolean): void {
  const matrix = [1.438, -0.062, -0.062, 0, 0, -0.122, 1.378, -0.122, 0, 0, -0.016, -0.016, 1.483, 0, 0, 0, 0, 0, 1, 0]

  this._loadMatrix(matrix, multiply)
}

ColorMatrixFilter.prototype.toBGR = function (this: ColorMatrixFilter, multiply?: boolean): void {
  const matrix = [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0]

  this._loadMatrix(matrix, multiply)
}

ColorMatrixFilter.prototype.kodachrome = function (this: ColorMatrixFilter, multiply?: boolean): void {
  const matrix = [1.1285582396593525, -0.3967382283601348, -0.03992559172921793, 0, 63.72958762196502, -0.16404339962244616, 1.0835251566291304, -0.05498805115633132, 0, 24.732407896706203, -0.16786010706155763, -0.5603416277695248, 1.6014850761964943, 0, 35.62982807460946, 0, 0, 0, 1, 0]

  this._loadMatrix(matrix, multiply)
}

ColorMatrixFilter.prototype.browni = function (this: ColorMatrixFilter, multiply?: boolean): void {
  const matrix = [0.5997023498159715, 0.34553243048391263, -0.2708298674538042, 0, 47.43192855600873, -0.037703249837783157, 0.8609577587992641, 0.15059552388459913, 0, -36.96841498319127, 0.24113635128153335, -0.07441037908422492, 0.44972182064877153, 0, -7.562075277591283, 0, 0, 0, 1, 0]

  this._loadMatrix(matrix, multiply)
}

ColorMatrixFilter.prototype.vintage = function (this: ColorMatrixFilter, multiply?: boolean): void {
  const matrix = [0.6279345635605994, 0.3202183420819367, -0.03965408211312453, 0, 9.651285835294123, 0.02578397704808868, 0.6441188644374771, 0.03259127616149294, 0, 7.462829176470591, 0.0466055556782719, -0.0851232987247891, 0.5241648018700465, 0, 5.159190588235296, 0, 0, 0, 1, 0]

  this._loadMatrix(matrix, multiply)
}

ColorMatrixFilter.prototype.reset = function (this: ColorMatrixFilter): void {
  const matrix = [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0]

  this._loadMatrix(matrix, false)
}

Object.defineProperty(ColorMatrixFilter.prototype, 'alpha', {
  enumerable: true,
  configurable: true,
  get(this: ColorMatrixFilter): number {
    return this.uniforms.uAlpha as number
  },
  set(this: ColorMatrixFilter, value: number) {
    this.uniforms.uAlpha = value
  },
})