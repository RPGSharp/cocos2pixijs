/**
 * PIXI.filters.BlurYFilter —— 垂直高斯模糊（对照 pixi.js 32359-32482 行）
 *
 * 与 BlurXFilter 完全对称，仅方向与 strength 公式按高度计算：
 * strength uniform = 1/output.size.height * (output.size.height/input.size.height)
 *   * strength / passes。其余语义（firstRun/多 pass/padding）见 BlurXFilter。
 */
import { settings } from '../settings'
import { Filter } from './Filter'
import type { Filter as FilterType, FilterManagerLike } from './Filter'
import type { RenderTarget as RenderTargetType } from '../renderers/webgl/RenderTarget'
import { generateBlurVertSource } from './generateBlurVertSource'
import { generateBlurFragSource } from './generateBlurFragSource'
import { getMaxBlurKernelSize } from './getMaxBlurKernelSize'

export interface BlurYFilter extends FilterType {
  blur: number
  quality: number
  strength: number
  passes: number
  firstRun: boolean
  _quality: number
  apply(filterManager: FilterManagerLike, input: RenderTargetType, output: RenderTargetType, clear?: boolean): void
}

export interface BlurYFilterConstructor {
  new (strength?: number, quality?: number, resolution?: number, kernelSize?: number): BlurYFilter
  (strength?: number, quality?: number, resolution?: number, kernelSize?: number): void
  prototype: BlurYFilter
}

export const BlurYFilter = function (this: BlurYFilter, strength?: number, quality?: number, resolution?: number, kernelSize?: number) {
  kernelSize = kernelSize || 5

  const vertSrc = generateBlurVertSource(kernelSize, false)
  const fragSrc = generateBlurFragSource(kernelSize)

  Filter.call(this, vertSrc, fragSrc)

  this.resolution = resolution || settings.RESOLUTION

  this._quality = 0

  this.quality = quality || 4
  this.strength = strength || 8

  this.firstRun = true
} as BlurYFilterConstructor

BlurYFilter.prototype = Object.create(Filter.prototype)
BlurYFilter.prototype.constructor = BlurYFilter

BlurYFilter.prototype.apply = function (this: BlurYFilter, filterManager: FilterManagerLike, input: RenderTargetType, output: RenderTargetType, clear?: boolean): void {
  if (this.firstRun) {
    const gl = filterManager.renderer.gl
    const kernelSize = getMaxBlurKernelSize(gl)

    this.vertexSrc = generateBlurVertSource(kernelSize, false)
    this.fragmentSrc = generateBlurFragSource(kernelSize)

    this.firstRun = false
  }

  this.uniforms.strength = 1 / output.size.height * (output.size.height / input.size.height)

  this.uniforms.strength = (this.uniforms.strength as number) * this.strength
  this.uniforms.strength = (this.uniforms.strength as number) / this.passes

  if (this.passes === 1) {
    filterManager.applyFilter(this, input, output, clear)
  } else {
    const renderTarget = filterManager.getRenderTarget(true)
    let flip = input
    let flop = renderTarget

    for (let i = 0; i < this.passes - 1; i++) {
      filterManager.applyFilter(this, flip, flop, true)

      const temp = flop

      flop = flip
      flip = temp
    }

    filterManager.applyFilter(this, flip, output, clear)

    filterManager.returnRenderTarget(renderTarget)
  }
}

Object.defineProperty(BlurYFilter.prototype, 'blur', {
  enumerable: true,
  configurable: true,
  get(this: BlurYFilter): number {
    return this.strength
  },
  set(this: BlurYFilter, value: number) {
    this.padding = Math.abs(value) * 2
    this.strength = value
  },
})

Object.defineProperty(BlurYFilter.prototype, 'quality', {
  enumerable: true,
  configurable: true,
  get(this: BlurYFilter): number {
    return this._quality
  },
  set(this: BlurYFilter, value: number) {
    this._quality = value
    this.passes = value
  },
})