/**
 * PIXI.WebGLState —— GL 状态管理（对照 pixi.js 17984-18234 行）
 *
 * activeState/defaultState 16 槽；attribState 供 VAO 启用/禁用属性；
 * setBlendMode 按映射表 blendFunc/blendFuncSeparate。
 */
import { mapWebGLBlendModesToPixi } from './blendModes'

const BLEND = 0
const DEPTH_TEST = 1
const FRONT_FACE = 2
const CULL_FACE = 3
const BLEND_FUNC = 4

export interface WebGLState {
  activeState: Uint8Array
  defaultState: Uint8Array
  stackIndex: number
  stack: Uint8Array[]
  gl: WebGLRenderingContext
  maxAttribs: number
  attribState: { tempAttribState: boolean[]; attribState: boolean[] }
  blendModes: number[][]
  nativeVaoExtension: { bindVertexArrayOES(vao: unknown): void } | null
  push(): void
  pop(): void
  setState(state: Uint8Array): void
  setBlend(value: number | boolean): void
  setBlendMode(value: number): void
  setDepthTest(value: number | boolean): void
  setCullFace(value: number | boolean): void
  setFrontFace(value: number | boolean): void
  resetAttributes(): void
  resetToDefault(): void
}

export interface WebGLStateConstructor {
  new (gl: WebGLRenderingContext): WebGLState
  (gl: WebGLRenderingContext): void
  prototype: WebGLState
}

export const WebGLState = function (this: WebGLState, gl: WebGLRenderingContext) {
  this.activeState = new Uint8Array(16)
  this.defaultState = new Uint8Array(16)

  // 默认开启混合
  this.defaultState[0] = 1

  this.stackIndex = 0
  this.stack = []

  this.gl = gl

  this.maxAttribs = gl.getParameter(gl.MAX_VERTEX_ATTRIBS) as number

  this.attribState = {
    tempAttribState: new Array(this.maxAttribs),
    attribState: new Array(this.maxAttribs),
  }

  this.blendModes = mapWebGLBlendModesToPixi(gl)

  this.nativeVaoExtension = (gl.getExtension('OES_vertex_array_object') ||
    gl.getExtension('MOZ_OES_vertex_array_object') ||
    gl.getExtension('WEBKIT_OES_vertex_array_object')) as WebGLState['nativeVaoExtension']
} as WebGLStateConstructor

WebGLState.prototype.push = function (this: WebGLState): void {
  let state = this.stack[this.stackIndex]

  if (!state) {
    state = this.stack[this.stackIndex] = new Uint8Array(16)
  }

  ++this.stackIndex

  for (let i = 0; i < this.activeState.length; i++) {
    state[i] = this.activeState[i]
  }
}

WebGLState.prototype.pop = function (this: WebGLState): void {
  const state = this.stack[--this.stackIndex]

  this.setState(state)
}

WebGLState.prototype.setState = function (this: WebGLState, state: Uint8Array): void {
  this.setBlend(state[BLEND])
  this.setDepthTest(state[DEPTH_TEST])
  this.setFrontFace(state[FRONT_FACE])
  this.setCullFace(state[CULL_FACE])
  this.setBlendMode(state[BLEND_FUNC])
}

WebGLState.prototype.setBlend = function (this: WebGLState, value: number | boolean): void {
  const v = value ? 1 : 0

  if (this.activeState[BLEND] === v) {
    return
  }

  this.activeState[BLEND] = v
  this.gl[v ? 'enable' : 'disable'](this.gl.BLEND)
}

WebGLState.prototype.setBlendMode = function (this: WebGLState, value: number): void {
  if (value === this.activeState[BLEND_FUNC]) {
    return
  }

  this.activeState[BLEND_FUNC] = value

  const mode = this.blendModes[value]

  if (mode.length === 2) {
    this.gl.blendFunc(mode[0], mode[1])
  } else {
    this.gl.blendFuncSeparate(mode[0], mode[1], mode[2], mode[3])
  }
}

WebGLState.prototype.setDepthTest = function (this: WebGLState, value: number | boolean): void {
  const v = value ? 1 : 0

  if (this.activeState[DEPTH_TEST] === v) {
    return
  }

  this.activeState[DEPTH_TEST] = v
  this.gl[v ? 'enable' : 'disable'](this.gl.DEPTH_TEST)
}

WebGLState.prototype.setCullFace = function (this: WebGLState, value: number | boolean): void {
  const v = value ? 1 : 0

  if (this.activeState[CULL_FACE] === v) {
    return
  }

  this.activeState[CULL_FACE] = v
  this.gl[v ? 'enable' : 'disable'](this.gl.CULL_FACE)
}

WebGLState.prototype.setFrontFace = function (this: WebGLState, value: number | boolean): void {
  const v = value ? 1 : 0

  if (this.activeState[FRONT_FACE] === v) {
    return
  }

  this.activeState[FRONT_FACE] = v
  this.gl.frontFace(this.gl[v ? 'CW' : 'CCW'])
}

WebGLState.prototype.resetAttributes = function (this: WebGLState): void {
  for (let i = 0; i < this.attribState.tempAttribState.length; i++) {
    this.attribState.tempAttribState[i] = false
  }

  for (let i = 0; i < this.attribState.attribState.length; i++) {
    this.attribState.attribState[i] = false
  }

  // 假定 0 号属性始终活跃
  for (let i = 1; i < this.maxAttribs; i++) {
    this.gl.disableVertexAttribArray(i)
  }
}

WebGLState.prototype.resetToDefault = function (this: WebGLState): void {
  if (this.nativeVaoExtension) {
    this.nativeVaoExtension.bindVertexArrayOES(null)
  }

  this.resetAttributes()

  // 强制覆盖 GL 状态
  for (let i = 0; i < this.activeState.length; ++i) {
    this.activeState[i] = 32
  }

  this.gl.pixelStorei(this.gl.UNPACK_FLIP_Y_WEBGL, false)

  this.setState(this.defaultState)
}