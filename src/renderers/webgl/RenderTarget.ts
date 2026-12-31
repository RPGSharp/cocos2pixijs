/**
 * PIXI.RenderTarget —— 渲染目标（对照 pixi.js 19917-20214 行）
 *
 * 关键语义：
 * - root（屏幕）投影 d = -2/h, ty = 1 - sy*d（y 向下）；
 *   非 root（离屏）d = +2/h, ty = -1 - sy*d（y 向上）；
 * - activate：bind FBO + calculateProjection + transform append + scissor/viewport；
 * - MV WindowLayer.renderWebGL 读取 projectionMatrix/sourceFrame/destinationFrame/root。
 */
import { SCALE_MODES } from '../../const'
import { GLFramebuffer } from '../../glCore/GLFramebuffer'
import type { GLFramebuffer as GLFramebufferType } from '../../glCore/GLFramebuffer'
import type { GLTexture as GLTextureType } from '../../glCore/GLTexture'
import { Rectangle } from '../../geometry/Rectangle'
import type { Rectangle as RectangleType } from '../../geometry/Rectangle'
import { Matrix } from '../../math/Matrix'
import type { Matrix as MatrixType } from '../../math/Matrix'
import type { Graphics as GraphicsType } from '../../display/Graphics'
import { settings } from '../../settings'

export interface RenderTarget {
  gl: WebGLRenderingContext
  frameBuffer: GLFramebufferType
  texture: GLTextureType | null
  clearColor: number[]
  size: RectangleType
  resolution: number
  projectionMatrix: MatrixType
  transform: MatrixType | null
  frame: RectangleType | null
  defaultFrame: RectangleType
  destinationFrame: RectangleType | null
  sourceFrame: RectangleType | null
  stencilBuffer: unknown
  stencilMaskStack: GraphicsType[]
  filterData: unknown
  scaleMode: number
  root: boolean
  clear(clearColor?: number[]): void
  attachStencilBuffer(): void
  setFrame(destinationFrame?: RectangleType, sourceFrame?: RectangleType): void
  activate(): void
  calculateProjection(destinationFrame: RectangleType, sourceFrame?: RectangleType): void
  resize(width: number, height: number): void
  destroy(): void
}

export interface RenderTargetConstructor {
  new (gl: WebGLRenderingContext, width?: number, height?: number, scaleMode?: number | null, resolution?: number, root?: boolean): RenderTarget
  (gl: WebGLRenderingContext, width?: number, height?: number, scaleMode?: number | null, resolution?: number, root?: boolean): void
  prototype: RenderTarget
}

export const RenderTarget = function (
  this: RenderTarget,
  gl: WebGLRenderingContext,
  width?: number,
  height?: number,
  scaleMode?: number | null,
  resolution?: number,
  root?: boolean,
) {
  this.gl = gl

  this.frameBuffer = null as unknown as GLFramebufferType
  this.texture = null

  this.clearColor = [0, 0, 0, 0]

  this.size = new Rectangle(0, 0, 1, 1)

  this.resolution = resolution || settings.RESOLUTION

  this.projectionMatrix = new Matrix()

  this.transform = null
  this.frame = null

  this.defaultFrame = new Rectangle()
  this.destinationFrame = null
  this.sourceFrame = null

  this.stencilBuffer = null
  this.stencilMaskStack = []

  this.filterData = null

  this.scaleMode = scaleMode !== undefined && scaleMode !== null ? scaleMode : settings.SCALE_MODE

  this.root = !!root

  if (!this.root) {
    this.frameBuffer = GLFramebuffer.createRGBA(gl, 100, 100)

    if (this.scaleMode === SCALE_MODES.NEAREST) {
      this.frameBuffer.texture!.enableNearestScaling()
    } else {
      this.frameBuffer.texture!.enableLinearScaling()
    }

    this.texture = this.frameBuffer.texture
  } else {
    // 屏幕：null framebuffer
    this.frameBuffer = new GLFramebuffer(gl, 100, 100)
    this.frameBuffer.framebuffer = null as unknown as WebGLFramebuffer
  }

  this.setFrame()

  this.resize(width || 0, height || 0)
} as RenderTargetConstructor

RenderTarget.prototype.clear = function (this: RenderTarget, clearColor?: number[]): void {
  const cc = clearColor || this.clearColor

  this.frameBuffer.clear(cc[0], cc[1], cc[2], cc[3])
}

RenderTarget.prototype.attachStencilBuffer = function (this: RenderTarget): void {
  if (!this.root) {
    this.frameBuffer.enableStencil()
  }
}

RenderTarget.prototype.setFrame = function (this: RenderTarget, destinationFrame?: RectangleType, sourceFrame?: RectangleType): void {
  this.destinationFrame = destinationFrame || this.destinationFrame || this.defaultFrame
  this.sourceFrame = sourceFrame || this.sourceFrame || this.destinationFrame
}

RenderTarget.prototype.activate = function (this: RenderTarget): void {
  const gl = this.gl

  this.frameBuffer.bind()

  this.calculateProjection(this.destinationFrame!, this.sourceFrame!)

  if (this.transform) {
    this.projectionMatrix.append(this.transform)
  }

  if (this.destinationFrame !== this.sourceFrame) {
    gl.enable(gl.SCISSOR_TEST)
    gl.scissor(this.destinationFrame!.x | 0, this.destinationFrame!.y | 0, (this.destinationFrame!.width * this.resolution) | 0, (this.destinationFrame!.height * this.resolution) | 0)
  } else {
    gl.disable(gl.SCISSOR_TEST)
  }

  gl.viewport(this.destinationFrame!.x | 0, this.destinationFrame!.y | 0, (this.destinationFrame!.width * this.resolution) | 0, (this.destinationFrame!.height * this.resolution) | 0)
}

RenderTarget.prototype.calculateProjection = function (this: RenderTarget, destinationFrame: RectangleType, sourceFrame?: RectangleType): void {
  const pm = this.projectionMatrix

  sourceFrame = sourceFrame || destinationFrame

  pm.identity()

  if (!this.root) {
    pm.a = (1 / destinationFrame.width) * 2
    pm.d = (1 / destinationFrame.height) * 2

    pm.tx = -1 - sourceFrame.x * pm.a
    pm.ty = -1 - sourceFrame.y * pm.d
  } else {
    pm.a = (1 / destinationFrame.width) * 2
    pm.d = (-1 / destinationFrame.height) * 2

    pm.tx = -1 - sourceFrame.x * pm.a
    pm.ty = 1 - sourceFrame.y * pm.d
  }
}

RenderTarget.prototype.resize = function (this: RenderTarget, width: number, height: number): void {
  width = width | 0
  height = height | 0

  if (this.size.width === width && this.size.height === height) {
    return
  }

  this.size.width = width
  this.size.height = height

  this.defaultFrame.width = width
  this.defaultFrame.height = height

  this.frameBuffer.resize(width * this.resolution, height * this.resolution)

  const projectionFrame = this.frame || this.size

  this.calculateProjection(projectionFrame)
}

RenderTarget.prototype.destroy = function (this: RenderTarget): void {
  this.frameBuffer.destroy()

  this.frameBuffer = null as unknown as GLFramebufferType
  this.texture = null
}