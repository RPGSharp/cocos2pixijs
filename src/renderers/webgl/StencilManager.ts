/**
 * PIXI.StencilManager —— WebGL 模板遮罩管理器（对照 pixi.js 19449-19576 行）
 *
 * 关键语义：
 * - setMaskStack：随 bindRenderTarget 切换每个渲染目标的模板栈，
 *   空栈关 STENCIL_TEST，非空开；
 * - pushStencil：colorMask(false) + stencilFunc(EQUAL, prevCount, bitwiseMask)
 *   + INCR，用 graphics 渲染器画遮罩形状；_useCurrent 恢复 colorMask 并
 *   以 EQUAL 当前栈深做后续绘制；
 * - popStencil：栈空 → 关 STENCIL_TEST + clear STENCIL_BUFFER_BIT + clearStencil(0)；
 *   否则 DECR 重画弹出形状；
 * - _getBitwiseMask：(1 << 栈深) - 1；
 * - destroy 保留原版 `stencilMaskStack.stencilStack = null` quirk。
 */
import type { Graphics as GraphicsType } from '../../display/Graphics'
import { WebGLManager } from './WebGLManager'
import type { WebGLRenderer as WebGLRendererType } from './WebGLRenderer'
import type { ObjectRenderer as ObjectRendererType } from './ObjectRenderer'

export interface StencilManager extends WebGLManager<WebGLRendererType> {
  stencilMaskStack: GraphicsType[]
  setMaskStack(stencilMaskStack: GraphicsType[]): void
  pushStencil(graphics: GraphicsType): void
  popStencil(): void
  _useCurrent(): void
  _getBitwiseMask(): number
  destroy(): void
}

export interface StencilManagerConstructor {
  new (renderer: WebGLRendererType): StencilManager
  (renderer: WebGLRendererType): void
  prototype: StencilManager
}

export const StencilManager = function (this: StencilManager, renderer: WebGLRendererType) {
  WebGLManager.call(this, renderer)

  // 原版初始为 null，bindRenderTarget → setMaskStack 后生效
  this.stencilMaskStack = null as unknown as GraphicsType[]
} as StencilManagerConstructor

StencilManager.prototype = Object.create(WebGLManager.prototype)
StencilManager.prototype.constructor = StencilManager

StencilManager.prototype.setMaskStack = function (this: StencilManager, stencilMaskStack: GraphicsType[]): void {
  this.stencilMaskStack = stencilMaskStack

  const gl = this.renderer.gl

  if (stencilMaskStack.length === 0) {
    gl.disable(gl.STENCIL_TEST)
  } else {
    gl.enable(gl.STENCIL_TEST)
  }
}

StencilManager.prototype.pushStencil = function (this: StencilManager, graphics: GraphicsType): void {
  this.renderer.setObjectRenderer(this.renderer.plugins.graphics as unknown as ObjectRendererType)

  this.renderer._activeRenderTarget.attachStencilBuffer()

  const gl = this.renderer.gl
  const prevMaskCount = this.stencilMaskStack.length

  if (prevMaskCount === 0) {
    gl.enable(gl.STENCIL_TEST)
  }

  this.stencilMaskStack.push(graphics)

  // 在新旧遮罩重叠处递增模板值
  gl.colorMask(false, false, false, false)
  gl.stencilFunc(gl.EQUAL, prevMaskCount, this._getBitwiseMask())
  gl.stencilOp(gl.KEEP, gl.KEEP, gl.INCR)
  this.renderer.plugins.graphics.render(graphics)

  this._useCurrent()
}

StencilManager.prototype.popStencil = function (this: StencilManager): void {
  this.renderer.setObjectRenderer(this.renderer.plugins.graphics as unknown as ObjectRendererType)

  const gl = this.renderer.gl
  const graphics = this.stencilMaskStack.pop()!

  if (this.stencilMaskStack.length === 0) {
    // 栈空：关模板测试并清空模板缓冲
    gl.disable(gl.STENCIL_TEST)
    gl.clear(gl.STENCIL_BUFFER_BIT)
    gl.clearStencil(0)
  } else {
    // 在弹出遮罩与其他遮罩重叠处递减模板值
    gl.colorMask(false, false, false, false)
    gl.stencilOp(gl.KEEP, gl.KEEP, gl.DECR)
    this.renderer.plugins.graphics.render(graphics)

    this._useCurrent()
  }
}

StencilManager.prototype._useCurrent = function (this: StencilManager): void {
  const gl = this.renderer.gl

  gl.colorMask(true, true, true, true)
  gl.stencilFunc(gl.EQUAL, this.stencilMaskStack.length, this._getBitwiseMask())
  gl.stencilOp(gl.KEEP, gl.KEEP, gl.KEEP)
}

StencilManager.prototype._getBitwiseMask = function (this: StencilManager): number {
  return (1 << this.stencilMaskStack.length) - 1
}

StencilManager.prototype.destroy = function (this: StencilManager): void {
  WebGLManager.prototype.destroy.call(this)

  // 原版 quirk：在数组上挂 stencilStack 属性（忠实保留）
  ;(this.stencilMaskStack as unknown as Record<string, unknown>).stencilStack = null
}