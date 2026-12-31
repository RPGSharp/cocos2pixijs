/**
 * PIXI.autoDetectRenderer —— 渲染器自动选择（对照 pixi.js 8233-8246 行）
 *
 * WebGL 可用且未 forceCanvas → WebGLRenderer；否则 CanvasRenderer。
 */
import { isWebGLSupported } from '../utils'
import { CanvasRenderer } from './canvas/CanvasRenderer'
import type { CanvasRenderer as CanvasRendererType } from './canvas/CanvasRenderer'
import { WebGLRenderer } from './webgl/WebGLRenderer'
import type { WebGLRenderer as WebGLRendererType } from './webgl/WebGLRenderer'
import type { RendererOptions } from './SystemRenderer'

export function autoDetectRenderer(
  options?: RendererOptions | number,
  arg1?: number | RendererOptions,
  arg2?: RendererOptions,
  arg3?: boolean,
): WebGLRendererType | CanvasRendererType {
  // 旧式 noWebGL 兼容
  let forceCanvas = !!(options && (options as RendererOptions).forceCanvas)

  if (arg3 !== undefined) {
    forceCanvas = arg3
  }

  if (!forceCanvas && isWebGLSupported()) {
    return new WebGLRenderer(options, arg1, arg2)
  }

  return new CanvasRenderer(options, arg1, arg2)
}