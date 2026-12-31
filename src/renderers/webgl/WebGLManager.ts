/**
 * PIXI.WebGLManager —— WebGL 管理器基类（对照 pixi.js 19591-19631 行）
 *
 * 构造时订阅 renderer 'context' 事件（保留库 TileRenderer/PictureRenderer
 * 的 onContextChange 依赖此时机）。
 */

/** 渲染器最小事件契约 */
export interface ManagerRenderer {
  on(event: string, fn: (...args: any[]) => void, context?: unknown): unknown
  off(event: string, fn: (...args: any[]) => void, context?: unknown): unknown
}

export interface WebGLManager<R extends ManagerRenderer = ManagerRenderer> {
  renderer: R
  onContextChange(): void
  destroy(): void
}

export interface WebGLManagerConstructor {
  new (renderer: ManagerRenderer): WebGLManager
  (renderer: ManagerRenderer): void
  prototype: WebGLManager
}

export const WebGLManager = function (this: WebGLManager, renderer: ManagerRenderer) {
  this.renderer = renderer

  this.renderer.on('context', this.onContextChange, this)
} as WebGLManagerConstructor

WebGLManager.prototype.onContextChange = function (this: WebGLManager): void {
  // 子类覆写：上下文初始化
}

WebGLManager.prototype.destroy = function (this: WebGLManager): void {
  this.renderer.off('context', this.onContextChange, this)

  this.renderer = null as unknown as ManagerRenderer
}