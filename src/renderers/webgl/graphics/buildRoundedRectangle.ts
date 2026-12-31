/**
 * buildRoundedRectangle —— 圆角矩形构建（对照 pixi.js 13342-13467 行）
 */
import earcut from 'earcut'
import { hex2rgb } from '../../../utils'
import type { GraphicsData as GraphicsDataType } from '../../../display/GraphicsData'
import type { RoundedRectangle as RoundedRectangleType } from '../../../geometry/RoundedRectangle'
import type { WebGLGraphicsData as WebGLGraphicsDataType } from './WebGLGraphicsData'
import buildLine from './buildLine'

function getPt(n1: number, n2: number, perc: number): number {
  const diff = n2 - n1

  return n1 + diff * perc
}

function quadraticBezierCurve(fromX: number, fromY: number, cpX: number, cpY: number, toX: number, toY: number, out: number[] = []): number[] {
  const n = 20
  const points = out

  let xa = 0
  let ya = 0
  let xb = 0
  let yb = 0
  let x = 0
  let y = 0

  for (let i = 0, j = 0; i <= n; ++i) {
    j = i / n

    xa = getPt(fromX, cpX, j)
    ya = getPt(fromY, cpY, j)
    xb = getPt(cpX, toX, j)
    yb = getPt(cpY, toY, j)

    x = getPt(xa, xb, j)
    y = getPt(ya, yb, j)

    points.push(x, y)
  }

  return points
}

export function buildRoundedRectangle(
  graphicsData: GraphicsDataType,
  webGLData: WebGLGraphicsDataType,
  webGLDataNativeLines?: WebGLGraphicsDataType,
): void {
  const rrectData = graphicsData.shape as RoundedRectangleType
  const x = rrectData.x
  const y = rrectData.y
  const width = rrectData.width
  const height = rrectData.height

  const radius = rrectData.radius

  const recPoints: number[] = []

  recPoints.push(x, y + radius)
  quadraticBezierCurve(x, y + height - radius, x, y + height, x + radius, y + height, recPoints)
  quadraticBezierCurve(x + width - radius, y + height, x + width, y + height, x + width, y + height - radius, recPoints)
  quadraticBezierCurve(x + width, y + radius, x + width, y, x + width - radius, y, recPoints)
  // 微小偏移避免 earcut 重叠点剖分失败（原版注释）
  quadraticBezierCurve(x + radius, y, x, y, x, y + radius + 0.0000000001, recPoints)

  if (graphicsData.fill) {
    const color = hex2rgb(graphicsData.fillColor as number)
    const alpha = graphicsData.fillAlpha

    const r = color[0] * alpha
    const g = color[1] * alpha
    const b = color[2] * alpha

    const verts = webGLData.points
    const indices = webGLData.indices

    const vecPos = verts.length / 6

    const triangles = earcut(recPoints, null, 2)

    for (let i = 0, j = triangles.length; i < j; i += 3) {
      indices.push(triangles[i] + vecPos)
      indices.push(triangles[i] + vecPos)
      indices.push(triangles[i + 1] + vecPos)
      indices.push(triangles[i + 2] + vecPos)
      indices.push(triangles[i + 2] + vecPos)
    }

    for (let i = 0, j = recPoints.length; i < j; i++) {
      verts.push(recPoints[i], recPoints[++i], r, g, b, alpha)
    }
  }

  if (graphicsData.lineWidth) {
    const tempPoints = graphicsData.points

    graphicsData.points = recPoints

    buildLine(graphicsData, webGLData, webGLDataNativeLines)

    graphicsData.points = tempPoints
  }
}