/**
 * PIXI.ObjectRenderer —— 对象渲染器插件基类（对照 pixi.js 19659-19709 行）
 *
 * 保留库 TileRenderer/PictureRenderer 继承本类；
 * stop() → flush()；start/flush/render 由子类覆写。
 */
import { WebGLManager } from './WebGLManager'
import type { WebGLManager as WebGLManagerType, ManagerRenderer } from './WebGLManager'

export interface ObjectRenderer<R extends ManagerRenderer = ManagerRenderer> extends WebGLManagerType<R> {
  start(): void
  stop(): void
  flush(): void
  render(object: unknown): void
}

export interface ObjectRendererConstructor {
  new (renderer: ManagerRenderer): ObjectRenderer
  (renderer: ManagerRenderer): void
  prototype: ObjectRenderer
}

export const ObjectRenderer = function (this: ObjectRenderer, renderer: ManagerRenderer) {
  WebGLManager.call(this, renderer)
} as ObjectRendererConstructor

ObjectRenderer.prototype = Object.create(WebGLManager.prototype)
ObjectRenderer.prototype.constructor = ObjectRenderer

ObjectRenderer.prototype.start = function (this: ObjectRenderer): void {
  // 子类覆写：设置 shader
}

ObjectRenderer.prototype.stop = function (this: ObjectRenderer): void {
  this.flush()
}

ObjectRenderer.prototype.flush = function (this: ObjectRenderer): void {
  // 子类覆写：清空批次
}

ObjectRenderer.prototype.render = function (this: ObjectRenderer, _object: unknown): void {
  // 子类覆写：渲染对象
}