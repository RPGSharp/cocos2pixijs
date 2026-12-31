/**
 * buildCircle —— 圆/椭圆构建（对照 pixi.js 12815-12879 行）
 */
import { SHAPES } from '../../../const'
import { hex2rgb } from '../../../utils'
import type { GraphicsData as GraphicsDataType } from '../../../display/GraphicsData'
import type { Circle as CircleType } from '../../../geometry/Circle'
import type { Ellipse as EllipseType } from '../../../geometry/Ellipse'
import type { WebGLGraphicsData as WebGLGraphicsDataType } from './WebGLGraphicsData'
import buildLine from './buildLine'

export function buildCircle(
  graphicsData: GraphicsDataType,
  webGLData: WebGLGraphicsDataType,
  webGLDataNativeLines?: WebGLGraphicsDataType,
): void {
  const circleData = graphicsData.shape as CircleType & EllipseType
  const x = circleData.x
  const y = circleData.y
  let width: number
  let height: number

  if (graphicsData.type === SHAPES.CIRC) {
    width = circleData.radius
    height = circleData.radius
  } else {
    width = circleData.width
    height = circleData.height
  }

  if (width === 0 || height === 0) {
    return
  }

  const totalSegs = Math.floor(30 * Math.sqrt(circleData.radius)) || Math.floor(15 * Math.sqrt(circleData.width + circleData.height))

  const seg = (Math.PI * 2) / totalSegs

  if (graphicsData.fill) {
    const color = hex2rgb(graphicsData.fillColor as number)
    const alpha = graphicsData.fillAlpha

    const r = color[0] * alpha
    const g = color[1] * alpha
    const b = color[2] * alpha

    const verts = webGLData.points
    const indices = webGLData.indices

    let vecPos = verts.length / 6

    indices.push(vecPos)

    for (let i = 0; i < totalSegs + 1; i++) {
      verts.push(x, y, r, g, b, alpha)
      verts.push(x + Math.sin(seg * i) * width, y + Math.cos(seg * i) * height, r, g, b, alpha)

      indices.push(vecPos++, vecPos++)
    }

    indices.push(vecPos - 1)
  }

  if (graphicsData.lineWidth) {
    const tempPoints = graphicsData.points

    graphicsData.points = []

    for (let i = 0; i < totalSegs + 1; i++) {
      graphicsData.points.push(x + Math.sin(seg * i) * width, y + Math.cos(seg * i) * height)
    }

    buildLine(graphicsData, webGLData, webGLDataNativeLines)

    graphicsData.points = tempPoints
  }
}