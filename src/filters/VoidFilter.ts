/**
 * PIXI.filters.VoidFilter —— 直通滤镜（对照 pixi.js 33508-33528 行）
 *
 * MV WindowLayer.renderWebGL 以 VoidFilter 做离屏合成；glShaderKey='void'。
 */
import { Filter } from './Filter'
import type { Filter as FilterType } from './Filter'

const VOID_VERTEX_SRC =
  'attribute vec2 aVertexPosition;\r\nattribute vec2 aTextureCoord;\r\n\r\nuniform mat3 projectionMatrix;\r\n\r\nvarying vec2 vTextureCoord;\r\n\r\nvoid main(void)\r\n{\r\n    gl_Position = vec4((projectionMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);\r\n    vTextureCoord = aTextureCoord;\r\n}'

const VOID_FRAGMENT_SRC =
  'varying vec2 vTextureCoord;\r\n\r\nuniform sampler2D uSampler;\r\n\r\nvoid main(void)\r\n{\r\n   gl_FragColor = texture2D(uSampler, vTextureCoord);\r\n}\r\n'

export interface VoidFilter extends FilterType {}

export interface VoidFilterConstructor {
  new (): VoidFilter
  (): void
  prototype: VoidFilter
}

export const VoidFilter = function (this: VoidFilter) {
  Filter.call(this, VOID_VERTEX_SRC, VOID_FRAGMENT_SRC)

  this.glShaderKey = 'void'
} as VoidFilterConstructor

VoidFilter.prototype = Object.create(Filter.prototype)
VoidFilter.prototype.constructor = VoidFilter