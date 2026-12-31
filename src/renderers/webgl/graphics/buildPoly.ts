/**
 * buildPoly —— 多边形构建（earcut 三角剖分，对照 pixi.js 13180-13235 行）
 */
import earcut from 'earcut'
import { hex2rgb } from '../../../utils'
import type { GraphicsData as GraphicsDataType } from '../../../display/GraphicsData'
import type { Polygon as PolygonType } from '../../../geometry/Polygon'
import type { WebGLGraphicsData as WebGLGraphicsDataType } from './WebGLGraphicsData'
import buildLine from './buildLine'

export function buildPoly(
  graphicsData: GraphicsDataType,
  webGLData: WebGLGraphicsDataType,
  webGLDataNativeLines?: WebGLGraphicsDataType,
): void {
  graphicsData.points = (graphicsData.shape as PolygonType).points.slice()

  let points = graphicsData.points

  if (graphicsData.fill && points.length >= 6) {
    const holeArray: number[] = []
    const holes = graphicsData.holes

    for (let i = 0; i < holes.length; i++) {
      const hole = holes[i] as PolygonType

      holeArray.push(points.length / 2)

      points = points.concat(hole.points)
    }

    const verts = webGLData.points
    const indices = webGLData.indices

    const length = points.length / 2

    const color = hex2rgb(graphicsData.fillColor as number)
    const alpha = graphicsData.fillAlpha
    const r = color[0] * alpha
    const g = color[1] * alpha
    const b = color[2] * alpha

    const triangles = earcut(points, holeArray, 2)

    if (!triangles) {
      return
    }

    const vertPos = verts.length / 6

    for (let i = 0; i < triangles.length; i += 3) {
      indices.push(triangles[i] + vertPos)
      indices.push(triangles[i] + vertPos)
      indices.push(triangles[i + 1] + vertPos)
      indices.push(triangles[i + 2] + vertPos)
      indices.push(triangles[i + 2] + vertPos)
    }

    for (let i = 0; i < length; i++) {
      verts.push(points[i * 2], points[i * 2 + 1], r, g, b, alpha)
    }
  }

  if (graphicsData.lineWidth > 0) {
    buildLine(graphicsData, webGLData, webGLDataNativeLines)
  }
}