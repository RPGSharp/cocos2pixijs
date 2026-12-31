/**
 * PIXI.filters.BlurXFilter —— 水平高斯模糊（对照 pixi.js 32193-32317 行）
 *
 * 关键语义：
 * - 构造时按 kernelSize（缺省 5）生成着色器；首次 apply 时按 GL 的
 *   MAX_VARYING_VECTORS 重新生成（firstRun），glShaderKey 保持构造时的键（原版语义）；
 * - strength uniform = 1/output.size.width * (output.size.width/input.size.width)
 *   * strength / passes（屏幕空间步长）；
 * - quality 即 passes；多 pass 时 flip/flop 交替，中间 pass 强制 clear；
 * - 构造函数直接写 strength（不走 blur 访问器），padding 保持 Filter 缺省 4，
 *   直到 blur 访问器被赋值才更新为 |value|*2（原版语义）。
 */
import { settings } from '../settings'
import { Filter } from './Filter'
import type { Filter as FilterType, FilterManagerLike } from './Filter'
import type { RenderTarget as RenderTargetType } from '../renderers/webgl/RenderTarget'
import { generateBlurVertSource } from './generateBlurVertSource'
import { generateBlurFragSource } from './generateBlurFragSource'
import { getMaxBlurKernelSize } from './getMaxBlurKernelSize'

export interface BlurXFilter extends FilterType {
  blur: number
  quality: number
  strength: number
  passes: number
  firstRun: boolean
  _quality: number
  apply(filterManager: FilterManagerLike, input: RenderTargetType, output: RenderTargetType, clear?: boolean): void
}

export interface BlurXFilterConstructor {
  new (strength?: number, quality?: number, resolution?: number, kernelSize?: number): BlurXFilter
  (strength?: number, quality?: number, resolution?: number, kernelSize?: number): void
  prototype: BlurXFilter
}

export const BlurXFilter = function (this: BlurXFilter, strength?: number, quality?: number, resolution?: number, kernelSize?: number) {
  kernelSize = kernelSize || 5

  const vertSrc = generateBlurVertSource(kernelSize, true)
  const fragSrc = generateBlurFragSource(kernelSize)

  Filter.call(this, vertSrc, fragSrc)

  this.resolution = resolution || settings.RESOLUTION

  this._quality = 0

  this.quality = quality || 4
  this.strength = strength || 8

  this.firstRun = true
} as BlurXFilterConstructor

BlurXFilter.prototype = Object.create(Filter.prototype)
BlurXFilter.prototype.constructor = BlurXFilter

BlurXFilter.prototype.apply = function (this: BlurXFilter, filterManager: FilterManagerLike, input: RenderTargetType, output: RenderTargetType, clear?: boolean): void {
  if (this.firstRun) {
    const gl = filterManager.renderer.gl
    const kernelSize = getMaxBlurKernelSize(gl)

    this.vertexSrc = generateBlurVertSource(kernelSize, true)
    this.fragmentSrc = generateBlurFragSource(kernelSize)

    this.firstRun = false
  }

  this.uniforms.strength = 1 / output.size.width * (output.size.width / input.size.width)

  // 屏幕空间！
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

Object.defineProperty(BlurXFilter.prototype, 'blur', {
  enumerable: true,
  configurable: true,
  get(this: BlurXFilter): number {
    return this.strength
  },
  set(this: BlurXFilter, value: number) {
    this.padding = Math.abs(value) * 2
    this.strength = value
  },
})

Object.defineProperty(BlurXFilter.prototype, 'quality', {
  enumerable: true,
  configurable: true,
  get(this: BlurXFilter): number {
    return this._quality
  },
  set(this: BlurXFilter, value: number) {
    this._quality = value
    this.passes = value
  },
})