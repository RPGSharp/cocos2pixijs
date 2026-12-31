/**
 * WebGLGraphicsData —— Graphics 的 GL 数据（对照 pixi.js 12620-12739 行）
 *
 * 顶点布局：aVertexPosition(2f) + aColor(4f) = 24 字节。
 */
import { GLBuffer } from '../../../glCore/GLBuffer'
import type { GLBuffer as GLBufferType } from '../../../glCore/GLBuffer'
import { VertexArrayObject } from '../../../glCore/VertexArrayObject'
import type { VertexArrayObject as VaoType, AttribState } from '../../../glCore/VertexArrayObject'
import type { Shader as ShaderType } from '../../../shader/Shader'

export interface WebGLGraphicsData {
  gl: WebGLRenderingContext
  color: number[]
  points: number[]
  indices: number[]
  buffer: GLBufferType
  indexBuffer: GLBufferType
  dirty: boolean
  nativeLines: boolean
  glPoints: Float32Array | null
  glIndices: Uint16Array | null
  shader: ShaderType
  vao: VaoType
  reset(): void
  upload(): void
  destroy(): void
}

export interface WebGLGraphicsDataConstructor {
  new (gl: WebGLRenderingContext, shader: ShaderType, attribsState?: AttribState | null): WebGLGraphicsData
  (gl: WebGLRenderingContext, shader: ShaderType, attribsState?: AttribState | null): void
  prototype: WebGLGraphicsData
}

export const WebGLGraphicsData = function (this: WebGLGraphicsData, gl: WebGLRenderingContext, shader: ShaderType, attribsState?: AttribState | null) {
  this.gl = gl

  this.color = [0, 0, 0]

  this.points = []
  this.indices = []

  this.buffer = GLBuffer.createVertexBuffer(gl)
  this.indexBuffer = GLBuffer.createIndexBuffer(gl)

  this.dirty = true
  this.nativeLines = false

  this.glPoints = null
  this.glIndices = null

  this.shader = shader

  this.vao = new VertexArrayObject(gl, attribsState)
    .addIndex(this.indexBuffer)
    .addAttribute(this.buffer, shader.attributes.aVertexPosition, gl.FLOAT, false, 4 * 6, 0)
    .addAttribute(this.buffer, shader.attributes.aColor, gl.FLOAT, false, 4 * 6, 2 * 4)
} as WebGLGraphicsDataConstructor

WebGLGraphicsData.prototype.reset = function (this: WebGLGraphicsData): void {
  this.points.length = 0
  this.indices.length = 0
}

WebGLGraphicsData.prototype.upload = function (this: WebGLGraphicsData): void {
  this.glPoints = new Float32Array(this.points)
  this.buffer.upload(this.glPoints)

  this.glIndices = new Uint16Array(this.indices)
  this.indexBuffer.upload(this.glIndices)

  this.dirty = false
}

WebGLGraphicsData.prototype.destroy = function (this: WebGLGraphicsData): void {
  this.color = null as unknown as number[]
  this.points = null as unknown as number[]
  this.indices = null as unknown as number[]

  this.vao.destroy()
  this.buffer.destroy()
  this.indexBuffer.destroy()

  this.gl = null as unknown as WebGLRenderingContext

  this.buffer = null as unknown as GLBufferType
  this.indexBuffer = null as unknown as GLBufferType

  this.glPoints = null
  this.glIndices = null
}