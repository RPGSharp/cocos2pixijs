/**
 * PIXI.GraphicsRenderer —— WebGL 图形渲染插件（对照 pixi.js 12391-12598 行）
 *
 * graphics._webGL[CONTEXT_UID] 缓存；dirty/clearDirty 增量更新；
 * 图元构建（buildPoly/buildRectangle/buildCircle/buildRoundedRectangle）。
 * 注册为 WebGLRenderer 'graphics' 插件（pixi-tilemap GraphicsLayer 依赖）。
 */
import { SHAPES } from '../../../const'
import type { Graphics as GraphicsType } from '../../../display/Graphics'
import { hex2rgb } from '../../../utils'
import { ObjectRenderer } from '../ObjectRenderer'
import type { ObjectRenderer as ObjectRendererType } from '../ObjectRenderer'
import { WebGLRenderer } from '../WebGLRenderer'
import type { WebGLRenderer as WebGLRendererType } from '../WebGLRenderer'
import { PrimitiveShader } from './PrimitiveShader'
import type { PrimitiveShader as PrimitiveShaderType } from './PrimitiveShader'
import { WebGLGraphicsData } from './WebGLGraphicsData'
import type { WebGLGraphicsData as WebGLGraphicsDataType } from './WebGLGraphicsData'
import { buildCircle } from './buildCircle'
import { buildPoly } from './buildPoly'
import { buildRectangle } from './buildRectangle'
import { buildRoundedRectangle } from './buildRoundedRectangle'

/** _webGL[uid] 缓存结构 */
interface GraphicsWebGLCache {
  lastIndex: number
  data: WebGLGraphicsDataType[]
  gl: WebGLRenderingContext
  clearDirty: number
  dirty: number
}

export interface GraphicsRenderer extends ObjectRendererType<WebGLRendererType> {
  graphicsDataPool: WebGLGraphicsDataType[]
  primitiveShader: PrimitiveShaderType | null
  gl: WebGLRenderingContext
  CONTEXT_UID: number
  onContextChange(): void
  render(graphics: GraphicsType): void
  updateGraphics(graphics: GraphicsType): void
  getWebGLData(webGL: GraphicsWebGLCache, type: number, nativeLines?: boolean): WebGLGraphicsDataType
  destroy(): void
}

export interface GraphicsRendererConstructor {
  new (renderer: WebGLRendererType): GraphicsRenderer
  (renderer: WebGLRendererType): void
  prototype: GraphicsRenderer
}

export const GraphicsRenderer = function (this: GraphicsRenderer, renderer: WebGLRendererType) {
  ObjectRenderer.call(this, renderer)

  this.graphicsDataPool = []

  this.primitiveShader = null

  this.gl = renderer.gl

  this.CONTEXT_UID = 0
} as GraphicsRendererConstructor

GraphicsRenderer.prototype = Object.create(ObjectRenderer.prototype)
GraphicsRenderer.prototype.constructor = GraphicsRenderer

GraphicsRenderer.prototype.onContextChange = function (this: GraphicsRenderer): void {
  this.gl = this.renderer.gl
  this.CONTEXT_UID = this.renderer.CONTEXT_UID
  this.primitiveShader = new PrimitiveShader(this.gl)
}

GraphicsRenderer.prototype.destroy = function (this: GraphicsRenderer): void {
  ObjectRenderer.prototype.destroy.call(this)

  for (let i = 0; i < this.graphicsDataPool.length; ++i) {
    this.graphicsDataPool[i].destroy()
  }

  this.graphicsDataPool = null as unknown as WebGLGraphicsDataType[]
}

GraphicsRenderer.prototype.render = function (this: GraphicsRenderer, graphics: GraphicsType): void {
  const renderer = this.renderer
  const gl = renderer.gl

  let webGL = graphics._webGL[this.CONTEXT_UID] as GraphicsWebGLCache | undefined

  if (!webGL || graphics.dirty !== webGL.dirty) {
    this.updateGraphics(graphics)

    webGL = graphics._webGL[this.CONTEXT_UID] as GraphicsWebGLCache
  }

  const shader = this.primitiveShader!

  renderer.bindShader(shader)
  renderer.state.setBlendMode(graphics.blendMode)

  for (let i = 0, n = webGL.data.length; i < n; i++) {
    const webGLData = webGL.data[i]
    const shaderTemp = webGLData.shader

    renderer.bindShader(shaderTemp)
    shaderTemp.uniforms.translationMatrix = graphics.transform.worldTransform.toArray(true)
    shaderTemp.uniforms.tint = hex2rgb(graphics.tint)
    shaderTemp.uniforms.alpha = graphics.worldAlpha

    renderer.bindVao(webGLData.vao)

    if (webGLData.nativeLines) {
      gl.drawArrays(gl.LINES, 0, webGLData.points.length / 6)
    } else {
      webGLData.vao.draw(gl.TRIANGLE_STRIP, webGLData.indices.length)
    }
  }
}

GraphicsRenderer.prototype.updateGraphics = function (this: GraphicsRenderer, graphics: GraphicsType): void {
  const gl = this.renderer.gl

  let webGL = graphics._webGL[this.CONTEXT_UID] as GraphicsWebGLCache | undefined

  if (!webGL) {
    webGL = graphics._webGL[this.CONTEXT_UID] = { lastIndex: 0, data: [], gl, clearDirty: -1, dirty: -1 }
  }

  webGL.dirty = graphics.dirty

  // clear 后回收全部 webGLData
  if (graphics.clearDirty !== webGL.clearDirty) {
    webGL.clearDirty = graphics.clearDirty

    for (let i = 0; i < webGL.data.length; i++) {
      this.graphicsDataPool.push(webGL.data[i])
    }

    webGL.data.length = 0
    webGL.lastIndex = 0
  }

  let webGLData: WebGLGraphicsDataType
  let webGLDataNativeLines: WebGLGraphicsDataType | undefined

  for (let i = webGL.lastIndex; i < graphics.graphicsData.length; i++) {
    const data = graphics.graphicsData[i]

    webGLData = this.getWebGLData(webGL, 0)

    if (data.nativeLines && data.lineWidth) {
      webGLDataNativeLines = this.getWebGLData(webGL, 0, true)
      webGL.lastIndex++
    }

    if (data.type === SHAPES.POLY) {
      buildPoly(data, webGLData, webGLDataNativeLines)
    }
    if (data.type === SHAPES.RECT) {
      buildRectangle(data, webGLData, webGLDataNativeLines)
    } else if (data.type === SHAPES.CIRC || data.type === SHAPES.ELIP) {
      buildCircle(data, webGLData, webGLDataNativeLines)
    } else if (data.type === SHAPES.RREC) {
      buildRoundedRectangle(data, webGLData, webGLDataNativeLines)
    }

    webGL.lastIndex++
  }

  this.renderer.bindVao(null)

  // 上传脏数据
  for (let i = 0; i < webGL.data.length; i++) {
    webGLData = webGL.data[i]

    if (webGLData.dirty) {
      webGLData.upload()
    }
  }
}

GraphicsRenderer.prototype.getWebGLData = function (
  this: GraphicsRenderer,
  webGL: GraphicsWebGLCache,
  _type: number,
  nativeLines?: boolean,
): WebGLGraphicsDataType {
  let webGLData = webGL.data[webGL.data.length - 1]

  if (!webGLData || webGLData.nativeLines !== nativeLines || webGLData.points.length > 320000) {
    // 原版此处传 state.attribsState（拼写错误，实为 undefined）；此处用 attribState 修正
    webGLData = this.graphicsDataPool.pop() || new WebGLGraphicsData(this.renderer.gl, this.primitiveShader!, this.renderer.state.attribState)
    webGLData.nativeLines = !!nativeLines
    webGLData.reset()
    webGL.data.push(webGLData)
  }

  webGLData.dirty = true

  return webGLData
}

// 注册为 WebGLRenderer 'graphics' 插件
WebGLRenderer.registerPlugin('graphics', GraphicsRenderer as never)