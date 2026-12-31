/**
 * PIXI.CanvasRenderTarget —— 离屏 canvas 目标（对照 pixi.js 16543-16642 行）
 *
 * MV Bitmap.snap（canvas 路径）读取 baseTexture._canvasRenderTarget.canvas。
 */
import { settings } from '../../settings'

export interface CanvasRenderTarget {
  canvas: HTMLCanvasElement
  context: CanvasRenderingContext2D
  resolution: number
  width: number
  height: number
  clear(): void
  resize(width: number, height: number): void
  destroy(): void
}

export interface CanvasRenderTargetConstructor {
  new (width: number, height: number, resolution?: number): CanvasRenderTarget
  (width: number, height: number, resolution?: number): void
  prototype: CanvasRenderTarget
}

export const CanvasRenderTarget = function (this: CanvasRenderTarget, width: number, height: number, resolution?: number) {
  this.canvas = document.createElement('canvas')
  this.context = this.canvas.getContext('2d')!

  this.resolution = resolution || settings.RESOLUTION

  this.resize(width, height)
} as CanvasRenderTargetConstructor

CanvasRenderTarget.prototype.clear = function (this: CanvasRenderTarget): void {
  this.context.setTransform(1, 0, 0, 1, 0, 0)
  this.context.clearRect(0, 0, this.canvas.width, this.canvas.height)
}

CanvasRenderTarget.prototype.resize = function (this: CanvasRenderTarget, width: number, height: number): void {
  this.canvas.width = width * this.resolution
  this.canvas.height = height * this.resolution
}

CanvasRenderTarget.prototype.destroy = function (this: CanvasRenderTarget): void {
  this.context = null as unknown as CanvasRenderingContext2D
  this.canvas = null as unknown as HTMLCanvasElement
}

Object.defineProperty(CanvasRenderTarget.prototype, 'width', {
  enumerable: true,
  configurable: true,
  get(this: CanvasRenderTarget): number {
    return this.canvas.width
  },
  set(this: CanvasRenderTarget, val: number) {
    this.canvas.width = val
  },
})

Object.defineProperty(CanvasRenderTarget.prototype, 'height', {
  enumerable: true,
  configurable: true,
  get(this: CanvasRenderTarget): number {
    return this.canvas.height
  },
  set(this: CanvasRenderTarget, val: number) {
    this.canvas.height = val
  },
})