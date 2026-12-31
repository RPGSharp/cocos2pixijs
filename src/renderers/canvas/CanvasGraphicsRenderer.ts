/**
 * PIXI.CanvasGraphicsRenderer —— Canvas 图形渲染插件（对照 pixi.js 12050-12283 行）
 *
 * 忠实移植原版的 ctx 路径绘制（图形路径编排属 API 层；精灵绘制走 cc 后端）。
 * 全分量乘 resolution；tint 变化时更新 _fillTint/_lineTint。
 * 注册为 CanvasRenderer 'graphics' 插件（pixi-tilemap GraphicsLayer 依赖）。
 */
import { SHAPES } from '../../const'
import type { Graphics as GraphicsType } from '../../display/Graphics'
import type { Polygon as PolygonType } from '../../geometry/Polygon'
import type { Rectangle as RectangleType } from '../../geometry/Rectangle'
import type { Circle as CircleType } from '../../geometry/Circle'
import type { Ellipse as EllipseType } from '../../geometry/Ellipse'
import type { RoundedRectangle as RoundedRectangleType } from '../../geometry/RoundedRectangle'
import type { CanvasRenderer as CanvasRendererType } from './CanvasRenderer'
import { CanvasRenderer } from './CanvasRenderer'

function hexColor(color: number): string {
  return '#' + ('00000' + (color | 0).toString(16)).substr(-6)
}

export interface CanvasGraphicsRenderer {
  renderer: CanvasRendererType
  render(graphics: GraphicsType): void
  updateGraphicsTint(graphics: GraphicsType): void
  renderPolygon(points: number[], close: boolean, context: CanvasRenderingContext2D): void
  destroy(): void
}

export interface CanvasGraphicsRendererConstructor {
  new (renderer: CanvasRendererType): CanvasGraphicsRenderer
  (renderer: CanvasRendererType): void
  prototype: CanvasGraphicsRenderer
}

export const CanvasGraphicsRenderer = function (this: CanvasGraphicsRenderer, renderer: CanvasRendererType) {
  this.renderer = renderer
} as CanvasGraphicsRendererConstructor

CanvasGraphicsRenderer.prototype.render = function (this: CanvasGraphicsRenderer, graphics: GraphicsType): void {
  const renderer = this.renderer
  const context = renderer.context
  const worldAlpha = graphics.worldAlpha
  const transform = graphics.transform.worldTransform
  const resolution = renderer.resolution

  context.setTransform(
    transform.a * resolution,
    transform.b * resolution,
    transform.c * resolution,
    transform.d * resolution,
    transform.tx * resolution,
    transform.ty * resolution,
  )

  if (graphics.dirty) {
    this.updateGraphicsTint(graphics)
    graphics.dirty = 0
  }

  renderer.setBlendMode(graphics.blendMode)

  for (let i = 0; i < graphics.graphicsData.length; i++) {
    const data = graphics.graphicsData[i]
    const shape = data.shape

    const fillColor = data._fillTint as number
    const lineColor = data._lineTint

    context.lineWidth = data.lineWidth

    if (data.type === SHAPES.POLY) {
      context.beginPath()

      this.renderPolygon((shape as PolygonType).points, (shape as PolygonType).closed, context)

      for (let j = 0; j < data.holes.length; j++) {
        this.renderPolygon((data.holes[j] as PolygonType).points, true, context)
      }

      if (data.fill) {
        context.globalAlpha = data.fillAlpha * worldAlpha
        context.fillStyle = hexColor(fillColor)
        context.fill()
      }
      if (data.lineWidth) {
        context.globalAlpha = data.lineAlpha * worldAlpha
        context.strokeStyle = hexColor(lineColor)
        context.stroke()
      }
    } else if (data.type === SHAPES.RECT) {
      const rect = shape as RectangleType

      if (data.fillColor || data.fillColor === 0) {
        context.globalAlpha = data.fillAlpha * worldAlpha
        context.fillStyle = hexColor(fillColor)
        context.fillRect(rect.x, rect.y, rect.width, rect.height)
      }
      if (data.lineWidth) {
        context.globalAlpha = data.lineAlpha * worldAlpha
        context.strokeStyle = hexColor(lineColor)
        context.strokeRect(rect.x, rect.y, rect.width, rect.height)
      }
    } else if (data.type === SHAPES.CIRC) {
      const circ = shape as CircleType

      context.beginPath()
      context.arc(circ.x, circ.y, circ.radius, 0, 2 * Math.PI)
      context.closePath()

      if (data.fill) {
        context.globalAlpha = data.fillAlpha * worldAlpha
        context.fillStyle = hexColor(fillColor)
        context.fill()
      }
      if (data.lineWidth) {
        context.globalAlpha = data.lineAlpha * worldAlpha
        context.strokeStyle = hexColor(lineColor)
        context.stroke()
      }
    } else if (data.type === SHAPES.ELIP) {
      const elip = shape as EllipseType

      const w = elip.width * 2
      const h = elip.height * 2

      const x = elip.x - w / 2
      const y = elip.y - h / 2

      context.beginPath()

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

      if (data.fill) {
        context.globalAlpha = data.fillAlpha * worldAlpha
        context.fillStyle = hexColor(fillColor)
        context.fill()
      }
      if (data.lineWidth) {
        context.globalAlpha = data.lineAlpha * worldAlpha
        context.strokeStyle = hexColor(lineColor)
        context.stroke()
      }
    } else if (data.type === SHAPES.RREC) {
      const rrec = shape as RoundedRectangleType

      const rx = rrec.x
      const ry = rrec.y
      const width = rrec.width
      const height = rrec.height
      let radius = rrec.radius

      const maxRadius = (Math.min(width, height) / 2) | 0

      radius = radius > maxRadius ? maxRadius : radius

      context.beginPath()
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

      if (data.fillColor || data.fillColor === 0) {
        context.globalAlpha = data.fillAlpha * worldAlpha
        context.fillStyle = hexColor(fillColor)
        context.fill()
      }

      if (data.lineWidth) {
        context.globalAlpha = data.lineAlpha * worldAlpha
        context.strokeStyle = hexColor(lineColor)
        context.stroke()
      }
    }
  }
}

CanvasGraphicsRenderer.prototype.updateGraphicsTint = function (this: CanvasGraphicsRenderer, graphics: GraphicsType): void {
  graphics._prevTint = graphics.tint

  const tintR = ((graphics.tint >> 16) & 0xff) / 255
  const tintG = ((graphics.tint >> 8) & 0xff) / 255
  const tintB = (graphics.tint & 0xff) / 255

  for (let i = 0; i < graphics.graphicsData.length; ++i) {
    const data = graphics.graphicsData[i]

    const fillColor = (data.fillColor as number) | 0
    const lineColor = data.lineColor | 0

    data._fillTint =
      ((((fillColor >> 16) & 0xff) / 255) * tintR * 255 << 16) +
      ((((fillColor >> 8) & 0xff) / 255) * tintG * 255 << 8) +
      (((fillColor & 0xff) / 255) * tintB * 255)

    data._lineTint =
      ((((lineColor >> 16) & 0xff) / 255) * tintR * 255 << 16) +
      ((((lineColor >> 8) & 0xff) / 255) * tintG * 255 << 8) +
      (((lineColor & 0xff) / 255) * tintB * 255)
  }
}

CanvasGraphicsRenderer.prototype.renderPolygon = function (
  this: CanvasGraphicsRenderer,
  points: number[],
  close: boolean,
  context: CanvasRenderingContext2D,
): void {
  context.moveTo(points[0], points[1])

  for (let j = 1; j < points.length / 2; ++j) {
    context.lineTo(points[j * 2], points[j * 2 + 1])
  }

  if (close) {
    context.closePath()
  }
}

CanvasGraphicsRenderer.prototype.destroy = function (this: CanvasGraphicsRenderer): void {
  this.renderer = null as unknown as CanvasRendererType
}

// 注册为 CanvasRenderer 'graphics' 插件（pixi-tilemap GraphicsLayer 依赖）
CanvasRenderer.registerPlugin('graphics', CanvasGraphicsRenderer as never)