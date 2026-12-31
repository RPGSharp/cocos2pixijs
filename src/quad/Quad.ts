/**
 * PIXI.Quad —— 四边形辅助（对照 pixi.js 19736-19890 行）
 *
 * pixi-picture 的 PictureShader 构造 tempQuad = new PIXI.Quad(gl) 并 initVao；
 * 顶点布局 interleaved [x,y,u,v]×4，stride 16 字节。
 */
import { GLBuffer } from '../glCore/GLBuffer'
import type { GLBuffer as GLBufferType } from '../glCore/GLBuffer'
import { VertexArrayObject } from '../glCore/VertexArrayObject'
import type { VertexArrayObject as VertexArrayObjectType } from '../glCore/VertexArrayObject'
import type { AttribState } from '../glCore/VertexArrayObject'
import type { Rectangle as RectangleType } from '../geometry/Rectangle'
import { createIndicesForQuads } from '../utils'
import type { Shader as ShaderType } from '../shader/Shader'

export interface Quad {
  gl: WebGLRenderingContext
  vertices: Float32Array
  uvs: Float32Array
  interleaved: Float32Array
  indices: Uint16Array
  vertexBuffer: GLBufferType
  indexBuffer: GLBufferType
  vao: VertexArrayObjectType
  initVao(shader: ShaderType): void
  map(targetTextureFrame: RectangleType, destinationFrame: RectangleType): Quad
  upload(): Quad
  destroy(): void
}

export interface QuadConstructor {
  new (gl: WebGLRenderingContext, state?: AttribState | null): Quad
  (gl: WebGLRenderingContext, state?: AttribState | null): void
  prototype: Quad
}

export const Quad = function (this: Quad, gl: WebGLRenderingContext, state?: AttribState | null) {
  this.gl = gl

  this.vertices = new Float32Array([-1, -1, 1, -1, 1, 1, -1, 1])
  this.uvs = new Float32Array([0, 0, 1, 0, 1, 1, 0, 1])

  this.interleaved = new Float32Array(8 * 2)

  for (let i = 0; i < 4; i++) {
    this.interleaved[i * 4] = this.vertices[i * 2]
    this.interleaved[i * 4 + 1] = this.vertices[i * 2 + 1]
    this.interleaved[i * 4 + 2] = this.uvs[i * 2]
    this.interleaved[i * 4 + 3] = this.uvs[i * 2 + 1]
  }

  this.indices = createIndicesForQuads(1)

  this.vertexBuffer = GLBuffer.createVertexBuffer(gl, this.interleaved, gl.STATIC_DRAW)
  this.indexBuffer = GLBuffer.createIndexBuffer(gl, this.indices, gl.STATIC_DRAW)

  this.vao = new VertexArrayObject(gl, state)
} as QuadConstructor

Quad.prototype.initVao = function (this: Quad, shader: ShaderType): void {
  this.vao
    .clear()
    .addIndex(this.indexBuffer)
    .addAttribute(this.vertexBuffer, shader.attributes.aVertexPosition, this.gl.FLOAT, false, 4 * 4, 0)
    .addAttribute(this.vertexBuffer, shader.attributes.aTextureCoord, this.gl.FLOAT, false, 4 * 4, 2 * 4)
}

Quad.prototype.map = function (this: Quad, targetTextureFrame: RectangleType, destinationFrame: RectangleType): Quad {
  let x = 0
  let y = 0

  this.uvs[0] = x
  this.uvs[1] = y

  this.uvs[2] = x + destinationFrame.width / targetTextureFrame.width
  this.uvs[3] = y

  this.uvs[4] = x + destinationFrame.width / targetTextureFrame.width
  this.uvs[5] = y + destinationFrame.height / targetTextureFrame.height

  this.uvs[6] = x
  this.uvs[7] = y + destinationFrame.height / targetTextureFrame.height

  x = destinationFrame.x
  y = destinationFrame.y

  this.vertices[0] = x
  this.vertices[1] = y

  this.vertices[2] = x + destinationFrame.width
  this.vertices[3] = y

  this.vertices[4] = x + destinationFrame.width
  this.vertices[5] = y + destinationFrame.height

  this.vertices[6] = x
  this.vertices[7] = y + destinationFrame.height

  return this
}

Quad.prototype.upload = function (this: Quad): Quad {
  for (let i = 0; i < 4; i++) {
    this.interleaved[i * 4] = this.vertices[i * 2]
    this.interleaved[i * 4 + 1] = this.vertices[i * 2 + 1]
    this.interleaved[i * 4 + 2] = this.uvs[i * 2]
    this.interleaved[i * 4 + 3] = this.uvs[i * 2 + 1]
  }

  this.vertexBuffer.upload(this.interleaved)

  return this
}

Quad.prototype.destroy = function (this: Quad): void {
  const gl = this.gl

  gl.deleteBuffer(this.vertexBuffer.buffer)
  gl.deleteBuffer(this.indexBuffer.buffer)
}