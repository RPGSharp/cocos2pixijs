/**
 * PIXI.filters.BlurFilter —— 高斯模糊（对照 pixi.js 32016-32151 行）
 *
 * 组合 BlurXFilter + BlurYFilter：apply 先取中间渲染目标，
 * X 遍输入→中间（clear=true），Y 遍中间→输出（clear=false），随后归还目标。
 * blur/blurX/blurY 赋值都会把 padding 更新为 max(|X.strength|,|Y.strength|)*2；
 * blendMode 实际作用于 blurYFilter（最后一遍）。
 */
import { settings } from '../settings'
import { Filter } from './Filter'
import type { Filter as FilterType, FilterManagerLike } from './Filter'
import type { RenderTarget as RenderTargetType } from '../renderers/webgl/RenderTarget'
import { BlurXFilter } from './BlurXFilter'
import type { BlurXFilter as BlurXFilterType } from './BlurXFilter'
import { BlurYFilter } from './BlurYFilter'
import type { BlurYFilter as BlurYFilterType } from './BlurYFilter'

export interface BlurFilter extends FilterType {
  blurXFilter: BlurXFilterType
  blurYFilter: BlurYFilterType
  blur: number
  quality: number
  blurX: number
  blurY: number
  apply(filterManager: FilterManagerLike, input: RenderTargetType, output: RenderTargetType): void
}

export interface BlurFilterConstructor {
  new (strength?: number, quality?: number, resolution?: number, kernelSize?: number): BlurFilter
  (strength?: number, quality?: number, resolution?: number, kernelSize?: number): void
  prototype: BlurFilter
}

export const BlurFilter = function (this: BlurFilter, strength?: number, quality?: number, resolution?: number, kernelSize?: number) {
  Filter.call(this)

  this.blurXFilter = new BlurXFilter(strength, quality, resolution, kernelSize)
  this.blurYFilter = new BlurYFilter(strength, quality, resolution, kernelSize)

  this.padding = 0
  this.resolution = resolution || settings.RESOLUTION
  this.quality = quality || 4
  this.blur = strength || 8
} as BlurFilterConstructor

BlurFilter.prototype = Object.create(Filter.prototype)
BlurFilter.prototype.constructor = BlurFilter

BlurFilter.prototype.apply = function (this: BlurFilter, filterManager: FilterManagerLike, input: RenderTargetType, output: RenderTargetType): void {
  const renderTarget = filterManager.getRenderTarget(true)

  this.blurXFilter.apply(filterManager, input, renderTarget, true)
  this.blurYFilter.apply(filterManager, renderTarget, output, false)

  filterManager.returnRenderTarget(renderTarget)
}

Object.defineProperty(BlurFilter.prototype, 'blur', {
  enumerable: true,
  configurable: true,
  get(this: BlurFilter): number {
    return this.blurXFilter.blur
  },
  set(this: BlurFilter, value: number) {
    this.blurXFilter.blur = this.blurYFilter.blur = value
    this.padding = Math.max(Math.abs(this.blurXFilter.strength), Math.abs(this.blurYFilter.strength)) * 2
  },
})

Object.defineProperty(BlurFilter.prototype, 'quality', {
  enumerable: true,
  configurable: true,
  get(this: BlurFilter): number {
    return this.blurXFilter.quality
  },
  set(this: BlurFilter, value: number) {
    this.blurXFilter.quality = this.blurYFilter.quality = value
  },
})

Object.defineProperty(BlurFilter.prototype, 'blurX', {
  enumerable: true,
  configurable: true,
  get(this: BlurFilter): number {
    return this.blurXFilter.blur
  },
  set(this: BlurFilter, value: number) {
    this.blurXFilter.blur = value
    this.padding = Math.max(Math.abs(this.blurXFilter.strength), Math.abs(this.blurYFilter.strength)) * 2
  },
})

Object.defineProperty(BlurFilter.prototype, 'blurY', {
  enumerable: true,
  configurable: true,
  get(this: BlurFilter): number {
    return this.blurYFilter.blur
  },
  set(this: BlurFilter, value: number) {
    this.blurYFilter.blur = value
    this.padding = Math.max(Math.abs(this.blurXFilter.strength), Math.abs(this.blurYFilter.strength)) * 2
  },
})

Object.defineProperty(BlurFilter.prototype, 'blendMode', {
  enumerable: true,
  configurable: true,
  get(this: BlurFilter): number {
    return this.blurYFilter._blendMode
  },
  set(this: BlurFilter, value: number) {
    this.blurYFilter._blendMode = value
  },
})