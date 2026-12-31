/**
 * PIXI.CanvasMaskManager —— Canvas 遮罩（对照 pixi.js 16368-16518 行）
 *
 * pushMask：save + setTransform（全分量乘 resolution）+ 图形路径 + clip；
 * popMask：restore + invalidateBlendMode。
 */
import { SHAPES } from '../../const'
import type { Graphics as GraphicsType } from '../../display/Graphics'
import type { Polygon as PolygonType } from '../../geometry/Polygon'
import type { Rectangle as RectangleType } from '../../geometry/Rectangle'
import type { Circle as CircleType } from '../../geometry/Circle'
import type { Ellipse as EllipseType } from '../../geometry/Ellipse'
import type { RoundedRectangle as RoundedRectangleType } from '../../geometry/RoundedRectangle'
import type { CanvasRenderer as CanvasRendererType } from './CanvasRenderer'

export interface CanvasMaskManager {
  renderer: CanvasRendererType
  pushMask(maskData: GraphicsType): void
  renderGraphicsShape(graphics: GraphicsType): void
  popMask(renderer: CanvasRendererType): void
  destroy(): void
}

export interface CanvasMaskManagerConstructor {
  new (renderer: CanvasRendererType): CanvasMaskManager
  (renderer: CanvasRendererType): void
  prototype: CanvasMaskManager
}

export const CanvasMaskManager = function (this: CanvasMaskManager, renderer: CanvasRendererType) {
  this.renderer = renderer
} as CanvasMaskManagerConstructor

CanvasMaskManager.prototype.pushMask = function (this: CanvasMaskManager, maskData: GraphicsType): void {
  const renderer = this.renderer

  renderer.context.save()

  const cacheAlpha = maskData.alpha
  const transform = maskData.transform.worldTransform
  const resolution = renderer.resolution

  renderer.context.setTransform(
    transform.a * resolution,
    transform.b * resolution,
    transform.c * resolution,
    transform.d * resolution,
    transform.tx * resolution,
    transform.ty * resolution,
  )

  // 图形遮罩（sprite alpha 遮罩原版亦不支持）
  if (!(maskData as unknown as { _texture?: unknown })._texture) {
    this.renderGraphicsShape(maskData)
    renderer.context.clip()
  }

  maskData.worldAlpha = cacheAlpha
}

CanvasMaskManager.prototype.renderGraphicsShape = function (this: CanvasMaskManager, graphics: GraphicsType): void {
  const context = this.renderer.context
  const len = graphics.graphicsData.length

  if (len === 0) {
    return
  }

  context.beginPath()

  for (let i = 0; i < len; i++) {
    const data = graphics.graphicsData[i]
    const shape = data.shape

    if (data.type === SHAPES.POLY) {
      const points = (shape as PolygonType).points

      context.moveTo(points[0], points[1])

      for (let j = 1; j < points.length / 2; j++) {
        context.lineTo(points[j * 2], points[j * 2 + 1])
      }

      if (points[0] === points[points.length - 2] && points[1] === points[points.length - 1]) {
        context.closePath()
      }
    } else if (data.type === SHAPES.RECT) {
      const rect = shape as RectangleType

      context.rect(rect.x, rect.y, rect.width, rect.height)
      context.closePath()
    } else if (data.type === SHAPES.CIRC) {
      const circ = shape as CircleType

      context.arc(circ.x, circ.y, circ.radius, 0, 2 * Math.PI)
      context.closePath()
    } else if (data.type === SHAPES.ELIP) {
      const elip = shape as EllipseType

      const w = elip.width * 2
      const h = elip.height * 2

      const x = elip.x - w / 2
      const y = elip.y - h / 2

      const kappa = 0.5522848
      const ox = (w / 2) * kappa
      const oy = (h / 2) * kappa
      const xe = x + w
      const ye = y + h
      const xm = x + w / 2
      const ym = y + h / 2

      context.moveTo(x, ym)
      context.bezierCurveTo(x, ym - oy, xm - ox, y, xm, y)
      context.bezierCurveTo(xm + ox, y, xe, ym - oy, xe, ym)
      context.bezierCurveTo(xe, ym + oy, xm + ox, ye, xm, ye)
      context.bezierCurveTo(xm - ox, ye, x, ym + oy, x, ym)
      context.closePath()
    } else if (data.type === SHAPES.RREC) {
      const rrec = shape as RoundedRectangleType

      const rx = rrec.x
      const ry = rrec.y
      const width = rrec.width
      const height = rrec.height
      let radius = rrec.radius

      const maxRadius = (Math.min(width, height) / 2) | 0

      radius = radius > maxRadius ? maxRadius : radius

      context.moveTo(rx, ry + radius)
      context.lineTo(rx, ry + height - radius)
      context.quadraticCurveTo(rx, ry + height, rx + radius, ry + height)
      context.lineTo(rx + width - radius, ry + height)
      context.quadraticCurveTo(rx + width, ry + height, rx + width, ry + height - radius)
      context.lineTo(rx + width, ry + radius)
      context.quadraticCurveTo(rx + width, ry, rx + width - radius, ry)
      context.lineTo(rx + radius, ry)
      context.quadraticCurveTo(rx, ry, rx, ry + radius)
      context.closePath()
    }
  }
}

CanvasMaskManager.prototype.popMask = function (this: CanvasMaskManager, renderer: CanvasRendererType): void {
  renderer.context.restore()
  renderer.invalidateBlendMode()
}

CanvasMaskManager.prototype.destroy = function (this: CanvasMaskManager): void {
  /* 空 */
}