/**
 * BatchBuffer —— 精灵批处理顶点缓冲（对照 pixi.js 21663-21701 行）
 */
export interface BatchBuffer {
  vertices: ArrayBuffer
  float32View: Float32Array
  uint32View: Uint32Array
  destroy(): void
}

export interface BatchBufferConstructor {
  new (size: number): BatchBuffer
  (size: number): void
  prototype: BatchBuffer
}

export const BatchBuffer = function (this: BatchBuffer, size: number) {
  this.vertices = new ArrayBuffer(size)

  this.float32View = new Float32Array(this.vertices)
  this.uint32View = new Uint32Array(this.vertices)
} as BatchBufferConstructor

BatchBuffer.prototype.destroy = function (this: BatchBuffer): void {
  this.vertices = null as unknown as ArrayBuffer
  this.float32View = null as unknown as Float32Array
  this.uint32View = null as unknown as Uint32Array
}