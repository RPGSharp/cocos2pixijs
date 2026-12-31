/**
 * glCore 命名空间（对照 pixi.js 1074-1099 行）
 *
 * 导出到 PIXI.glCore；保留库依赖 PIXI.glCore.VertexArrayObject.FORCE_NATIVE
 * 与 PIXI.glCore.GLBuffer.createVertexBuffer/createIndexBuffer。
 */
import { GLBuffer } from './GLBuffer'
import { GLFramebuffer } from './GLFramebuffer'
import { GLShader } from './GLShader'
import { GLTexture } from './GLTexture'
import { setVertexAttribArrays, VertexArrayObject } from './VertexArrayObject'
import * as shader from './shader'

/** 创建 WebGL 上下文（对照 pixi.js 1058-1070 行） */
export function createContext(canvas: HTMLCanvasElement, options?: WebGLContextAttributes): WebGLRenderingContext {
  const gl = (canvas.getContext('webgl', options) ||
    canvas.getContext('experimental-webgl', options)) as WebGLRenderingContext | null

  if (!gl) {
    throw new Error('This browser does not support webGL. Try using the canvas renderer')
  }

  return gl
}

export const glCore = {
  createContext,
  setVertexAttribArrays,
  GLBuffer,
  GLFramebuffer,
  GLShader,
  GLTexture,
  VertexArrayObject,
  shader,
}

export { GLBuffer } from './GLBuffer'
export { GLFramebuffer } from './GLFramebuffer'
export { GLShader } from './GLShader'
export { GLTexture } from './GLTexture'
export { VertexArrayObject, setVertexAttribArrays } from './VertexArrayObject'
export * from './shader'