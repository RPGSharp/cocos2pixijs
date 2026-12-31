/**
 * buildRectangle —— 矩形构建（对照 pixi.js 13262-13311 行）
 */
import { hex2rgb } from '../../../utils'
import type { GraphicsData as GraphicsDataType } from '../../../display/GraphicsData'
import type { Rectangle as RectangleType } from '../../../geometry/Rectangle'
import type { WebGLGraphicsData as WebGLGraphicsDataType } from './WebGLGraphicsData'
import buildLine from './buildLine'

export function buildRectangle(
  graphicsData: GraphicsDataType,
  webGLData: WebGLGraphicsDataType,
  webGLDataNativeLines?: WebGLGraphicsDataType,
): void {
  const rectData = graphicsData.shape as RectangleType
  const x = rectData.x
  const y = rectData.y
  const width = rectData.width
  const height = rectData.height

  if (graphicsData.fill) {
    const color = hex2rgb(graphicsData.fillColor as number)
    const alpha = graphicsData.fillAlpha

    const r = color[0] * alpha
    const g = color[1] * alpha
    const b = color[2] * alpha

    const verts = webGLData.points
    const indices = webGLData.indices

    const vertPos = verts.length / 6

    verts.push(x, y)
    verts.push(r, g, b, alpha)

    verts.push(x + width, y)
    verts.push(r, g, b, alpha)

    verts.push(x, y + height)
    verts.push(r, g, b, alpha)

    verts.push(x + width, y + height)
    verts.push(r, g, b, alpha)

    // 两个退化三角形（TRIANGLE_STRIP 拼接）
    indices.push(vertPos, vertPos, vertPos + 1, vertPos + 2, vertPos + 3, vertPos + 3)
  }

  if (graphicsData.lineWidth) {
    const tempPoints = graphicsData.points

    graphicsData.points = [x, y, x + width, y, x + width, y + height, x, y + height, x, y]

    buildLine(graphicsData, webGLData, webGLDataNativeLines)

    graphicsData.points = tempPoints
  }
}