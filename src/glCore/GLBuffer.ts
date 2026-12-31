/**
 * PIXI.glCore.GLBuffer —— WebGL 缓冲（对照 pixi.js 21-127 行）
 *
 * upload 语义：已有容量足够时用 bufferSubData，否则 bufferData（保留库依赖）。
 */

const EMPTY_ARRAY_BUFFER = new ArrayBuffer(0)

/** 缓冲数据类型 */
export type BufferData = ArrayBuffer | ArrayBufferView

export interface GLBuffer {
  gl: WebGLRenderingContext
  buffer: WebGLBuffer
  type: number
  drawType: number
  data: BufferData
  _updateID: number
  upload(data?: BufferData, offset?: number, dontBind?: boolean): void
  bind(): void
  destroy(): void
}

export interface GLBufferConstructor {
  new (gl: WebGLRenderingContext, type?: number, data?: BufferData, drawType?: number): GLBuffer
  (gl: WebGLRenderingContext, type?: number, data?: BufferData, drawType?: number): void
  prototype: GLBuffer
  createVertexBuffer(gl: WebGLRenderingContext, data?: BufferData, drawType?: number): GLBuffer
  createIndexBuffer(gl: WebGLRenderingContext, data?: BufferData, drawType?: number): GLBuffer
  create(gl: WebGLRenderingContext, type: number, data?: BufferData, drawType?: number): GLBuffer
}

export const GLBuffer = function (
  this: GLBuffer,
  gl: WebGLRenderingContext,
  type?: number,
  data?: BufferData,
  drawType?: number,
) {
  this.gl = gl
  this.buffer = gl.createBuffer()!
  this.type = type || gl.ARRAY_BUFFER
  this.drawType = drawType || gl.STATIC_DRAW
  this.data = EMPTY_ARRAY_BUFFER

  if (data) {
    this.upload(data)
  }

  this._updateID = 0
} as GLBufferConstructor

GLBuffer.prototype.upload = function (this: GLBuffer, data?: BufferData, offset?: number, dontBind?: boolean): void {
  if (!dontBind) {
    this.bind()
  }

  const gl = this.gl

  data = data || this.data
  offset = offset || 0

  // 容量足够 → 子数据更新；否则重新分配
  if (this.data.byteLength >= data.byteLength) {
    gl.bufferSubData(this.type, offset, data as ArrayBufferView)
  } else {
    gl.bufferData(this.type, data as ArrayBufferView, this.drawType)
  }

  this.data = data
}

GLBuffer.prototype.bind = function (this: GLBuffer): void {
  this.gl.bindBuffer(this.type, this.buffer)
}

GLBuffer.prototype.destroy = function (this: GLBuffer): void {
  this.gl.deleteBuffer(this.buffer)
}

GLBuffer.createVertexBuffer = function (gl: WebGLRenderingContext, data?: BufferData, drawType?: number): GLBuffer {
  return new GLBuffer(gl, gl.ARRAY_BUFFER, data, drawType)
}

GLBuffer.createIndexBuffer = function (gl: WebGLRenderingContext, data?: BufferData, drawType?: number): GLBuffer {
  return new GLBuffer(gl, gl.ELEMENT_ARRAY_BUFFER, data, drawType)
}

GLBuffer.create = function (gl: WebGLRenderingContext, type: number, data?: BufferData, drawType?: number): GLBuffer {
  return new GLBuffer(gl, type, data, drawType)
}