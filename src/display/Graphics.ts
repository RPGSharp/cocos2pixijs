/**
 * PIXI.Graphics —— 矢量图形（对照 pixi.js 10788-11892 行）
 *
 * MV 依赖：
 * - WindowLayer._windowMask 直接改写 graphicsData[0].shape 与 _currentBounds/boundsDirty；
 * - ScreenSprite 用 beginFill/drawRect/endFill；
 * - isFastRect 决定 WebGL scissor 快速路径；
 * - pixi-tilemap GraphicsLayer 依赖 _webGL[uid]/dirty/transform.worldTransform 可赋值。
 *
 * generateCanvasTexture 依赖 CanvasRenderer，M6 补齐（当前调用抛错提示）。
 */
import { BLEND_MODES, SHAPES } from '../const'
import { Circle, Ellipse, Polygon, Rectangle, RoundedRectangle } from '../geometry'
import type { Polygon as PolygonType, Rectangle as RectangleType } from '../geometry'
import { Point } from '../math'
import type { Point as PointType } from '../math'
import { hex2rgb, rgb2hex } from '../utils'
import { Bounds } from './Bounds'
import type { Bounds as BoundsType } from './Bounds'
import { Container } from './Container'
import type { Container as ContainerType, DestroyOptions } from './Container'
import { GraphicsData } from './GraphicsData'
import type { GraphicsData as GraphicsDataType, GraphicsShape } from './GraphicsData'
import { Sprite } from './Sprite'
import type { Sprite as SpriteType } from './Sprite'
import { Texture } from '../textures/Texture'
import type { CanvasRendererLike, WebGLRendererLike } from '../renderers/RendererLike'
import { bezierCurveTo } from './utils/bezierCurveTo'

const tempPoint = new Point()
const tempColor1: number[] = []
const tempColor2: number[] = []

export interface Graphics extends ContainerType {
  fillAlpha: number
  lineWidth: number
  nativeLines: boolean
  lineColor: number
  lineAlpha?: number
  graphicsData: GraphicsDataType[]
  tint: number
  _prevTint: number
  blendMode: number
  currentPath: GraphicsDataType | null
  /** WebGL 渲染缓存（渲染器 ID → 缓存对象；结构由 GraphicsRenderer 定义） */
  _webGL: Record<number, any>
  isMask: boolean
  boundsPadding: number
  _localBounds: BoundsType
  dirty: number
  fastRectDirty: number
  clearDirty: number
  boundsDirty: number
  cachedSpriteDirty: boolean
  _spriteRect: SpriteType | null
  _fastRect: boolean
  filling?: boolean
  fillColor?: number | null

  clone(): Graphics
  lineStyle(lineWidth?: number, color?: number, alpha?: number): Graphics
  moveTo(x: number, y: number): Graphics
  lineTo(x: number, y: number): Graphics
  quadraticCurveTo(cpX: number, cpY: number, toX: number, toY: number): Graphics
  bezierCurveTo(cpX: number, cpY: number, cpX2: number, cpY2: number, toX: number, toY: number): Graphics
  arcTo(x1: number, y1: number, x2: number, y2: number, radius: number): Graphics
  arc(cx: number, cy: number, radius: number, startAngle: number, endAngle: number, anticlockwise?: boolean): Graphics
  beginFill(color?: number, alpha?: number): Graphics
  endFill(): Graphics
  drawRect(x: number, y: number, width: number, height: number): Graphics
  drawRoundedRect(x: number, y: number, width: number, height: number, radius: number): Graphics
  drawCircle(x: number, y: number, radius: number): Graphics
  drawEllipse(x: number, y: number, width: number, height: number): Graphics
  drawPolygon(path: number[] | PointType[] | PolygonType): Graphics
  clear(): Graphics
  isFastRect(): boolean
  _renderSpriteRect(renderer: WebGLRendererLike): void
  containsPoint(point: PointType): boolean
  updateLocalBounds(): void
  drawShape(shape: GraphicsShape): GraphicsDataType
  generateCanvasTexture(scaleMode?: number, resolution?: number): Texture
  closePath(): Graphics
  addHole(): Graphics
}

export interface GraphicsConstructor {
  new (nativeLines?: boolean): Graphics
  (nativeLines?: boolean): void
  prototype: Graphics
  _SPRITE_TEXTURE: Texture | null
}

export const Graphics = function (this: Graphics, nativeLines = false) {
  Container.call(this)

  this.fillAlpha = 1
  this.lineWidth = 0
  this.nativeLines = nativeLines
  this.lineColor = 0

  this.graphicsData = []

  this.tint = 0xffffff
  this._prevTint = 0xffffff

  this.blendMode = BLEND_MODES.NORMAL

  this.currentPath = null

  this._webGL = {}

  this.isMask = false
  this.boundsPadding = 0

  this._localBounds = new Bounds()

  this.dirty = 0
  this.fastRectDirty = -1
  this.clearDirty = 0
  this.boundsDirty = -1

  this.cachedSpriteDirty = false

  this._spriteRect = null
  this._fastRect = false
} as GraphicsConstructor

Graphics.prototype = Object.create(Container.prototype)
Graphics.prototype.constructor = Graphics

Graphics.prototype.clone = function (this: Graphics): Graphics {
  const clone = new Graphics()

  clone.renderable = this.renderable
  clone.fillAlpha = this.fillAlpha
  clone.lineWidth = this.lineWidth
  clone.lineColor = this.lineColor
  clone.tint = this.tint
  clone.blendMode = this.blendMode
  clone.isMask = this.isMask
  clone.boundsPadding = this.boundsPadding
  clone.dirty = 0
  clone.cachedSpriteDirty = this.cachedSpriteDirty

  // 拷贝绘制数据
  for (let i = 0; i < this.graphicsData.length; ++i) {
    clone.graphicsData.push(this.graphicsData[i].clone())
  }

  clone.currentPath = clone.graphicsData[clone.graphicsData.length - 1]

  clone.updateLocalBounds()

  return clone
}

Graphics.prototype.lineStyle = function (this: Graphics, lineWidth = 0, color = 0, alpha = 1): Graphics {
  this.lineWidth = lineWidth
  this.lineColor = color
  this.lineAlpha = alpha

  if (this.currentPath) {
    if ((this.currentPath.shape as PolygonType).points.length) {
      // 线段中途换样式：从末点起新路径
      const shape = new Polygon((this.currentPath.shape as PolygonType).points.slice(-2))

      shape.closed = false

      this.drawShape(shape)
    } else {
      // 空路径：直接设置线属性
      this.currentPath.lineWidth = this.lineWidth
      this.currentPath.lineColor = this.lineColor
      this.currentPath.lineAlpha = this.lineAlpha
    }
  }

  return this
}

Graphics.prototype.moveTo = function (this: Graphics, x: number, y: number): Graphics {
  const shape = new Polygon([x, y])

  shape.closed = false
  this.drawShape(shape)

  return this
}

Graphics.prototype.lineTo = function (this: Graphics, x: number, y: number): Graphics {
  ;(this.currentPath!.shape as PolygonType).points.push(x, y)
  this.dirty++

  return this
}

Graphics.prototype.quadraticCurveTo = function (this: Graphics, cpX: number, cpY: number, toX: number, toY: number): Graphics {
  if (this.currentPath) {
    if ((this.currentPath.shape as PolygonType).points.length === 0) {
      ;(this.currentPath.shape as PolygonType).points = [0, 0]
    }
  } else {
    this.moveTo(0, 0)
  }

  const n = 20
  const points = (this.currentPath!.shape as PolygonType).points
  let xa = 0
  let ya = 0

  if (points.length === 0) {
    this.moveTo(0, 0)
  }

  const fromX = points[points.length - 2]
  const fromY = points[points.length - 1]

  for (let i = 1; i <= n; ++i) {
    const j = i / n

    xa = fromX + (cpX - fromX) * j
    ya = fromY + (cpY - fromY) * j

    points.push(xa + (cpX + (toX - cpX) * j - xa) * j, ya + (cpY + (toY - cpY) * j - ya) * j)
  }

  this.dirty++

  return this
}

Graphics.prototype.bezierCurveTo = function (
  this: Graphics,
  cpX: number,
  cpY: number,
  cpX2: number,
  cpY2: number,
  toX: number,
  toY: number,
): Graphics {
  if (this.currentPath) {
    if ((this.currentPath.shape as PolygonType).points.length === 0) {
      ;(this.currentPath.shape as PolygonType).points = [0, 0]
    }
  } else {
    this.moveTo(0, 0)
  }

  const points = (this.currentPath!.shape as PolygonType).points

  const fromX = points[points.length - 2]
  const fromY = points[points.length - 1]

  points.length -= 2

  bezierCurveTo(fromX, fromY, cpX, cpY, cpX2, cpY2, toX, toY, points)

  this.dirty++

  return this
}

Graphics.prototype.arcTo = function (this: Graphics, x1: number, y1: number, x2: number, y2: number, radius: number): Graphics {
  if (this.currentPath) {
    if ((this.currentPath.shape as PolygonType).points.length === 0) {
      ;(this.currentPath.shape as PolygonType).points.push(x1, y1)
    }
  } else {
    this.moveTo(x1, y1)
  }

  const points = (this.currentPath!.shape as PolygonType).points
  const fromX = points[points.length - 2]
  const fromY = points[points.length - 1]
  const a1 = fromY - y1
  const b1 = fromX - x1
  const a2 = y2 - y1
  const b2 = x2 - x1
  const mm = Math.abs(a1 * b2 - b1 * a2)

  if (mm < 1.0e-8 || radius === 0) {
    if (points[points.length - 2] !== x1 || points[points.length - 1] !== y1) {
      points.push(x1, y1)
    }
  } else {
    const dd = a1 * a1 + b1 * b1
    const cc = a2 * a2 + b2 * b2
    const tt = a1 * a2 + b1 * b2
    const k1 = (radius * Math.sqrt(dd)) / mm
    const k2 = (radius * Math.sqrt(cc)) / mm
    const j1 = (k1 * tt) / dd
    const j2 = (k2 * tt) / cc
    const cx = k1 * b2 + k2 * b1
    const cy = k1 * a2 + k2 * a1
    const px = b1 * (k2 + j1)
    const py = a1 * (k2 + j1)
    const qx = b2 * (k1 + j2)
    const qy = a2 * (k1 + j2)
    const startAngle = Math.atan2(py - cy, px - cx)
    const endAngle = Math.atan2(qy - cy, qx - cx)

    this.arc(cx + x1, cy + y1, radius, startAngle, endAngle, b1 * a2 > b2 * a1)
  }

  this.dirty++

  return this
}

Graphics.prototype.arc = function (
  this: Graphics,
  cx: number,
  cy: number,
  radius: number,
  startAngle: number,
  endAngle: number,
  anticlockwise = false,
): Graphics {
  if (startAngle === endAngle) {
    return this
  }

  if (!anticlockwise && endAngle <= startAngle) {
    endAngle += Math.PI * 2
  } else if (anticlockwise && startAngle <= endAngle) {
    startAngle += Math.PI * 2
  }

  const sweep = endAngle - startAngle
  const segs = Math.ceil(Math.abs(sweep) / (Math.PI * 2)) * 40

  if (sweep === 0) {
    return this
  }

  const startX = cx + Math.cos(startAngle) * radius
  const startY = cy + Math.sin(startAngle) * radius

  let points = this.currentPath ? (this.currentPath.shape as PolygonType).points : null

  if (points) {
    if (points[points.length - 2] !== startX || points[points.length - 1] !== startY) {
      points.push(startX, startY)
    }
  } else {
    this.moveTo(startX, startY)
    points = (this.currentPath!.shape as PolygonType).points
  }

  const theta = sweep / (segs * 2)
  const theta2 = theta * 2

  const cTheta = Math.cos(theta)
  const sTheta = Math.sin(theta)

  const segMinus = segs - 1

  const remainder = (segMinus % 1) / segMinus

  for (let i = 0; i <= segMinus; ++i) {
    const real = i + remainder * i

    const angle = theta + startAngle + theta2 * real

    const c = Math.cos(angle)
    const s = -Math.sin(angle)

    points.push((cTheta * c + sTheta * s) * radius + cx, (cTheta * -s + sTheta * c) * radius + cy)
  }

  this.dirty++

  return this
}

Graphics.prototype.beginFill = function (this: Graphics, color = 0, alpha = 1): Graphics {
  this.filling = true
  this.fillColor = color
  this.fillAlpha = alpha

  if (this.currentPath) {
    if ((this.currentPath.shape as PolygonType).points.length <= 2) {
      this.currentPath.fill = this.filling
      this.currentPath.fillColor = this.fillColor
      this.currentPath.fillAlpha = this.fillAlpha
    }
  }

  return this
}

Graphics.prototype.endFill = function (this: Graphics): Graphics {
  this.filling = false
  this.fillColor = null
  this.fillAlpha = 1

  return this
}

Graphics.prototype.drawRect = function (this: Graphics, x: number, y: number, width: number, height: number): Graphics {
  this.drawShape(new Rectangle(x, y, width, height))

  return this
}

Graphics.prototype.drawRoundedRect = function (
  this: Graphics,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
): Graphics {
  this.drawShape(new RoundedRectangle(x, y, width, height, radius))

  return this
}

Graphics.prototype.drawCircle = function (this: Graphics, x: number, y: number, radius: number): Graphics {
  this.drawShape(new Circle(x, y, radius))

  return this
}

Graphics.prototype.drawEllipse = function (this: Graphics, x: number, y: number, width: number, height: number): Graphics {
  this.drawShape(new Ellipse(x, y, width, height))

  return this
}

Graphics.prototype.drawPolygon = function (this: Graphics, path: number[] | PointType[] | PolygonType): Graphics {
  let points: number[] | PointType[] = path as number[] | PointType[]

  let closed = true

  if (points instanceof Polygon) {
    closed = points.closed
    points = points.points
  }

  if (!Array.isArray(points)) {
    points = Array.prototype.slice.call(arguments) as number[]
  }

  const shape = new Polygon(points as number[])

  shape.closed = closed

  this.drawShape(shape)

  return this
}

Graphics.prototype.clear = function (this: Graphics): Graphics {
  if (this.lineWidth || this.filling || this.graphicsData.length > 0) {
    this.lineWidth = 0
    this.filling = false

    this.boundsDirty = -1
    this.dirty++
    this.clearDirty++
    this.graphicsData.length = 0
  }

  this.currentPath = null
  this._spriteRect = null

  return this
}

Graphics.prototype.isFastRect = function (this: Graphics): boolean {
  return this.graphicsData.length === 1 && this.graphicsData[0].shape.type === SHAPES.RECT && !this.graphicsData[0].lineWidth
}

Graphics.prototype._renderWebGL = function (this: Graphics, renderer: WebGLRendererLike): void {
  if (this.dirty !== this.fastRectDirty) {
    this.fastRectDirty = this.dirty
    this._fastRect = this.isFastRect()
  }

  if (this._fastRect) {
    this._renderSpriteRect(renderer)
  } else {
    renderer.setObjectRenderer(renderer.plugins.graphics)
    renderer.plugins.graphics.render(this)
  }
}

Graphics.prototype._renderSpriteRect = function (this: Graphics, renderer: WebGLRendererLike): void {
  const rect = this.graphicsData[0].shape as RectangleType

  if (!this._spriteRect) {
    this._spriteRect = new Sprite(new Texture(Texture.WHITE))
  }

  const sprite = this._spriteRect

  if (this.tint === 0xffffff) {
    sprite.tint = this.graphicsData[0].fillColor as number
  } else {
    const t1 = tempColor1
    const t2 = tempColor2

    hex2rgb(this.graphicsData[0].fillColor as number, t1)
    hex2rgb(this.tint, t2)

    t1[0] *= t2[0]
    t1[1] *= t2[1]
    t1[2] *= t2[2]

    sprite.tint = rgb2hex(t1)
  }
  sprite.alpha = this.graphicsData[0].fillAlpha
  sprite.worldAlpha = this.worldAlpha * sprite.alpha
  sprite.blendMode = this.blendMode

  sprite._texture._frame.width = rect.width
  sprite._texture._frame.height = rect.height

  sprite.transform.worldTransform = this.transform.worldTransform

  sprite.anchor.set(-rect.x / rect.width, -rect.y / rect.height)
  sprite._onAnchorUpdate()

  sprite._renderWebGL(renderer)
}

Graphics.prototype._renderCanvas = function (this: Graphics, renderer: CanvasRendererLike): void {
  if (this.isMask === true) {
    return
  }

  renderer.plugins.graphics.render(this)
}

Graphics.prototype._calculateBounds = function (this: Graphics): void {
  if (this.boundsDirty !== this.dirty) {
    this.boundsDirty = this.dirty
    this.updateLocalBounds()

    this.cachedSpriteDirty = true
  }

  const lb = this._localBounds

  this._bounds.addFrame(this.transform, lb.minX, lb.minY, lb.maxX, lb.maxY)
}

Graphics.prototype.containsPoint = function (this: Graphics, point: PointType): boolean {
  this.worldTransform.applyInverse(point, tempPoint)

  const graphicsData = this.graphicsData

  for (let i = 0; i < graphicsData.length; ++i) {
    const data = graphicsData[i]

    if (!data.fill) {
      continue
    }

    // 仅处理填充
    if (data.shape) {
      if (data.shape.contains(tempPoint.x, tempPoint.y)) {
        if (data.holes) {
          for (let j = 0; j < data.holes.length; j++) {
            const hole = data.holes[j]

            if (hole.contains(tempPoint.x, tempPoint.y)) {
              return false
            }
          }
        }

        return true
      }
    }
  }

  return false
}

Graphics.prototype.updateLocalBounds = function (this: Graphics): void {
  let minX = Infinity
  let maxX = -Infinity

  let minY = Infinity
  let maxY = -Infinity

  if (this.graphicsData.length) {
    let shape: GraphicsShape
    let x = 0
    let y = 0
    let w = 0
    let h = 0

    for (let i = 0; i < this.graphicsData.length; i++) {
      const data = this.graphicsData[i]
      const type = data.type
      const lineWidth = data.lineWidth

      shape = data.shape

      if (type === SHAPES.RECT || type === SHAPES.RREC) {
        const rect = shape as RectangleType

        x = rect.x - lineWidth / 2
        y = rect.y - lineWidth / 2
        w = rect.width + lineWidth
        h = rect.height + lineWidth

        minX = x < minX ? x : minX
        maxX = x + w > maxX ? x + w : maxX

        minY = y < minY ? y : minY
        maxY = y + h > maxY ? y + h : maxY
      } else if (type === SHAPES.CIRC) {
        const circ = shape as Circle

        x = circ.x
        y = circ.y
        w = circ.radius + lineWidth / 2
        h = circ.radius + lineWidth / 2

        minX = x - w < minX ? x - w : minX
        maxX = x + w > maxX ? x + w : maxX

        minY = y - h < minY ? y - h : minY
        maxY = y + h > maxY ? y + h : maxY
      } else if (type === SHAPES.ELIP) {
        const elip = shape as Ellipse

        x = elip.x
        y = elip.y
        w = elip.width + lineWidth / 2
        h = elip.height + lineWidth / 2

        minX = x - w < minX ? x - w : minX
        maxX = x + w > maxX ? x + w : maxX

        minY = y - h < minY ? y - h : minY
        maxY = y + h > maxY ? y + h : maxY
      } else {
        // POLY：逐段计算线宽包围盒
        const points = (shape as PolygonType).points
        let x2 = 0
        let y2 = 0
        let dx = 0
        let dy = 0
        let rw = 0
        let rh = 0
        let cx = 0
        let cy = 0

        for (let j = 0; j + 2 < points.length; j += 2) {
          x = points[j]
          y = points[j + 1]
          x2 = points[j + 2]
          y2 = points[j + 3]
          dx = Math.abs(x2 - x)
          dy = Math.abs(y2 - y)
          h = lineWidth
          w = Math.sqrt(dx * dx + dy * dy)

          if (w < 1e-9) {
            continue
          }

          rw = ((h / w) * dy + dx) / 2
          rh = ((h / w) * dx + dy) / 2
          cx = (x2 + x) / 2
          cy = (y2 + y) / 2

          minX = cx - rw < minX ? cx - rw : minX
          maxX = cx + rw > maxX ? cx + rw : maxX

          minY = cy - rh < minY ? cy - rh : minY
          maxY = cy + rh > maxY ? cy + rh : maxY
        }
      }
    }
  } else {
    minX = 0
    maxX = 0
    minY = 0
    maxY = 0
  }

  const padding = this.boundsPadding

  this._localBounds.minX = minX - padding
  this._localBounds.maxX = maxX + padding

  this._localBounds.minY = minY - padding
  this._localBounds.maxY = maxY + padding
}

Graphics.prototype.drawShape = function (this: Graphics, shape: GraphicsShape): GraphicsDataType {
  if (this.currentPath) {
    // 空路径（<=2 点）丢弃
    if ((this.currentPath.shape as PolygonType).points.length <= 2) {
      this.graphicsData.pop()
    }
  }

  this.currentPath = null

  const data = new GraphicsData(
    this.lineWidth,
    this.lineColor,
    this.lineAlpha!,
    this.fillColor,
    this.fillAlpha,
    this.filling!,
    this.nativeLines,
    shape,
  )

  this.graphicsData.push(data)

  if (data.type === SHAPES.POLY) {
    ;(data.shape as PolygonType).closed = (data.shape as PolygonType).closed || this.filling!
    this.currentPath = data
  }

  this.dirty++

  return data
}

Graphics.prototype.generateCanvasTexture = function (this: Graphics, _scaleMode?: number, _resolution?: number): Texture {
  // M6：CanvasRenderer 就绪后补齐（依赖 renderer.render(graphics, rt, true, matrix)）
  throw new Error('Graphics.generateCanvasTexture 待 M6（CanvasRenderer）实现')
}

Graphics.prototype.closePath = function (this: Graphics): Graphics {
  const currentPath = this.currentPath

  if (currentPath && currentPath.shape) {
    ;(currentPath.shape as PolygonType).close()
  }

  return this
}

Graphics.prototype.addHole = function (this: Graphics): Graphics {
  const hole = this.graphicsData.pop()!

  this.currentPath = this.graphicsData[this.graphicsData.length - 1]

  this.currentPath.addHole(hole.shape)
  this.currentPath = null

  return this
}

Graphics.prototype.destroy = function (this: Graphics, options?: DestroyOptions | boolean): void {
  Container.prototype.destroy.call(this, options)

  // 销毁各 GraphicsData
  for (let i = 0; i < this.graphicsData.length; ++i) {
    this.graphicsData[i].destroy()
  }

  // 原版此处遍历小写 _webgl（未定义字段，for-in 空操作）——忠实保留该行为
  const webglLower = (this as unknown as { _webgl?: Record<string, { data: Array<{ destroy(): void }> }> })._webgl

  for (const id in webglLower) {
    for (let j = 0; j < webglLower![id].data.length; ++j) {
      webglLower![id].data[j].destroy()
    }
  }

  if (this._spriteRect) {
    this._spriteRect.destroy()
  }

  this.graphicsData = null as unknown as GraphicsDataType[]

  this.currentPath = null
  this._webGL = null as unknown as Record<number, { data: Array<{ destroy(): void }> }>
  this._localBounds = null as unknown as BoundsType
}

Graphics._SPRITE_TEXTURE = null