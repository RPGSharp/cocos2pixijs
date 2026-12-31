/**
 * PIXI.MaskManager —— WebGL 遮罩管理器（对照 pixi.js 19243-19423 行）
 *
 * 关键语义：
 * - pushMask 分派：texture → 精灵遮罩（SpriteMaskFilter 滤镜管线）；
 *   enableScissor && !scissor && root && 无模板栈 && isFastRect 且旋转为 90° 整数倍
 *   → scissor 快速路径；否则模板（stencil）路径；
 * - pushSpriteMask：alphaMaskPool 复用 SpriteMaskFilter，target.filterArea 取遮罩包围盒；
 * - pushScissorMask：临时 renderable=true 取 getBounds().fit(renderTarget.size)，
 *   root 目标 y 翻转（GL scissor 原点在左下）；
 * - MV WindowLayer.renderWebGL 直接调用 pushScissorMask/popScissorMask。
 */
import type { Rectangle as RectangleType } from '../../geometry/Rectangle'
import type { Matrix as MatrixType } from '../../math/Matrix'
import type { DisplayObject as DisplayObjectType } from '../../display/DisplayObject'
import type { Sprite as SpriteType } from '../../display/Sprite'
import type { Graphics as GraphicsType } from '../../display/Graphics'
import { SpriteMaskFilter } from '../../filters/SpriteMaskFilter'
import type { SpriteMaskFilter as SpriteMaskFilterType } from '../../filters/SpriteMaskFilter'
import { WebGLManager } from './WebGLManager'
import type { WebGLRenderer as WebGLRendererType } from './WebGLRenderer'
import type { RenderTarget as RenderTargetType } from './RenderTarget'

/** 遮罩数据结构化契约（Sprite 带 texture；Graphics 带 isFastRect） */
export interface MaskData {
  texture?: unknown
  renderable: boolean
  worldTransform: MatrixType
  getBounds(skipUpdate?: boolean): RectangleType
  isFastRect?(): boolean
}

export interface MaskManager extends WebGLManager<WebGLRendererType> {
  scissor: boolean
  scissorData: MaskData | null
  scissorRenderTarget: RenderTargetType | null
  enableScissor: boolean
  alphaMaskPool: SpriteMaskFilterType[][]
  alphaMaskIndex: number
  pushMask(target: DisplayObjectType, maskData: MaskData): void
  popMask(target: DisplayObjectType, maskData: MaskData): void
  pushSpriteMask(target: DisplayObjectType, maskData: SpriteType): void
  popSpriteMask(): void
  pushStencilMask(maskData: GraphicsType): void
  popStencilMask(): void
  pushScissorMask(target: unknown, maskData: MaskData): void
  popScissorMask(): void
}

export interface MaskManagerConstructor {
  new (renderer: WebGLRendererType): MaskManager
  (renderer: WebGLRendererType): void
  prototype: MaskManager
}

export const MaskManager = function (this: MaskManager, renderer: WebGLRendererType) {
  WebGLManager.call(this, renderer)

  this.scissor = false
  this.scissorData = null
  this.scissorRenderTarget = null

  this.enableScissor = true

  this.alphaMaskPool = []
  this.alphaMaskIndex = 0
} as MaskManagerConstructor

MaskManager.prototype = Object.create(WebGLManager.prototype)
MaskManager.prototype.constructor = MaskManager

MaskManager.prototype.pushMask = function (this: MaskManager, target: DisplayObjectType, maskData: MaskData): void {
  // 原版注释：root 检查意味着渲染纹理上不使用 scissor（pixijs/pixi.js#3545）
  if (maskData.texture) {
    this.pushSpriteMask(target, maskData as unknown as SpriteType)
  } else if (
    this.enableScissor &&
    !this.scissor &&
    this.renderer._activeRenderTarget.root &&
    !this.renderer.stencilManager.stencilMaskStack.length &&
    maskData.isFastRect!()
  ) {
    const matrix = maskData.worldTransform

    let rot = Math.atan2(matrix.b, matrix.a)

    // 取最近角度
    rot = Math.round(rot * (180 / Math.PI))

    if (rot % 90) {
      this.pushStencilMask(maskData as unknown as GraphicsType)
    } else {
      this.pushScissorMask(target, maskData)
    }
  } else {
    this.pushStencilMask(maskData as unknown as GraphicsType)
  }
}

MaskManager.prototype.popMask = function (this: MaskManager, _target: DisplayObjectType, maskData: MaskData): void {
  if (maskData.texture) {
    this.popSpriteMask()
  } else if (this.enableScissor && !this.renderer.stencilManager.stencilMaskStack.length) {
    this.popScissorMask()
  } else {
    this.popStencilMask()
  }
}

MaskManager.prototype.pushSpriteMask = function (this: MaskManager, target: DisplayObjectType, maskData: SpriteType): void {
  let alphaMaskFilter = this.alphaMaskPool[this.alphaMaskIndex]

  if (!alphaMaskFilter) {
    alphaMaskFilter = this.alphaMaskPool[this.alphaMaskIndex] = [new SpriteMaskFilter(maskData)]
  }

  alphaMaskFilter[0].resolution = this.renderer.resolution
  alphaMaskFilter[0].maskSprite = maskData

  // 原版注释：可能引发问题！filterArea 取遮罩包围盒
  target.filterArea = maskData.getBounds(true)

  this.renderer.filterManager.pushFilter(target, alphaMaskFilter)

  this.alphaMaskIndex++
}

MaskManager.prototype.popSpriteMask = function (this: MaskManager): void {
  this.renderer.filterManager.popFilter()
  this.alphaMaskIndex--
}

MaskManager.prototype.pushStencilMask = function (this: MaskManager, maskData: GraphicsType): void {
  this.renderer.currentRenderer.stop()
  this.renderer.stencilManager.pushStencil(maskData)
}

MaskManager.prototype.popStencilMask = function (this: MaskManager): void {
  this.renderer.currentRenderer.stop()
  this.renderer.stencilManager.popStencil()
}

MaskManager.prototype.pushScissorMask = function (this: MaskManager, _target: unknown, maskData: MaskData): void {
  maskData.renderable = true

  const renderTarget = this.renderer._activeRenderTarget

  const bounds = maskData.getBounds()

  bounds.fit(renderTarget.size)
  maskData.renderable = false

  this.renderer.gl.enable(this.renderer.gl.SCISSOR_TEST)

  const resolution = this.renderer.resolution

  // root（屏幕）scissor y 翻转；离屏目标 y 向上无需翻转
  this.renderer.gl.scissor(
    bounds.x * resolution,
    (renderTarget.root ? renderTarget.size.height - bounds.y - bounds.height : bounds.y) * resolution,
    bounds.width * resolution,
    bounds.height * resolution,
  )

  this.scissorRenderTarget = renderTarget
  this.scissorData = maskData
  this.scissor = true
}

MaskManager.prototype.popScissorMask = function (this: MaskManager): void {
  this.scissorRenderTarget = null
  this.scissorData = null
  this.scissor = false

  const gl = this.renderer.gl

  gl.disable(gl.SCISSOR_TEST)
}