/**
 * PIXI.WebGLExtract —— WebGL 像素提取（对照 pixi.js 29480-29676 行）
 *
 * MV Bitmap.snap（WebGL）依赖 renderer.extract.canvas(renderTexture)；
 * RenderTexture 路径 flipY=false，屏幕路径 flipY=true。
 * 注册为 WebGLRenderer 'extract' 插件。
 */
import { Rectangle } from '../../../geometry/Rectangle'
import { RenderTexture } from '../../../textures/RenderTexture'
import type { RenderTexture as RenderTextureType } from '../../../textures/RenderTexture'
import type { DisplayObject as DisplayObjectType } from '../../../display/DisplayObject'
import { CanvasRenderTarget } from '../../canvas/CanvasRenderTarget'
import { WebGLRenderer } from '../WebGLRenderer'
import type { WebGLRenderer as WebGLRendererType } from '../WebGLRenderer'
import type { RenderTarget as RenderTargetType } from '../RenderTarget'

const TEMP_RECT = new Rectangle()
const BYTES_PER_PIXEL = 4

export interface WebGLExtract {
  renderer: WebGLRendererType
  image(target?: DisplayObjectType | RenderTextureType): HTMLImageElement
  base64(target?: DisplayObjectType | RenderTextureType): string
  canvas(target?: DisplayObjectType | RenderTextureType): HTMLCanvasElement
  pixels(target?: DisplayObjectType | RenderTextureType): Uint8Array
  destroy(): void
}

export interface WebGLExtractConstructor {
  new (renderer: WebGLRendererType): WebGLExtract
  (renderer: WebGLRendererType): void
  prototype: WebGLExtract
}

export const WebGLExtract = function (this: WebGLExtract, renderer: WebGLRendererType) {
  this.renderer = renderer
  ;(renderer as unknown as { extract: WebGLExtract }).extract = this
} as WebGLExtractConstructor

WebGLExtract.prototype.image = function (this: WebGLExtract, target?: DisplayObjectType | RenderTextureType): HTMLImageElement {
  const image = new Image()

  image.src = this.base64(target)

  return image
}

WebGLExtract.prototype.base64 = function (this: WebGLExtract, target?: DisplayObjectType | RenderTextureType): string {
  return this.canvas(target).toDataURL()
}

WebGLExtract.prototype.canvas = function (this: WebGLExtract, target?: DisplayObjectType | RenderTextureType): HTMLCanvasElement {
  const renderer = this.renderer
  let textureBuffer: RenderTargetType | undefined
  let resolution: number
  let frame: Rectangle
  let flipY = false
  let renderTexture: RenderTextureType | undefined

  if (target) {
    if (target instanceof RenderTexture) {
      renderTexture = target
    } else {
      renderTexture = renderer.generateTexture(target)
    }
  }

  if (renderTexture) {
    textureBuffer = renderTexture.baseTexture._glRenderTargets![renderer.CONTEXT_UID] as RenderTargetType
    resolution = textureBuffer.resolution
    frame = renderTexture.frame
    flipY = false
  } else {
    textureBuffer = renderer.rootRenderTarget
    resolution = textureBuffer.resolution
    flipY = true

    frame = TEMP_RECT
    frame.width = textureBuffer.size.width
    frame.height = textureBuffer.size.height
  }

  const width = frame.width * resolution
  const height = frame.height * resolution

  const canvasBuffer = new CanvasRenderTarget(width, height)

  if (textureBuffer) {
    renderer.bindRenderTarget(textureBuffer)

    const webglPixels = new Uint8Array(BYTES_PER_PIXEL * width * height)

    const gl = renderer.gl

    gl.readPixels(frame.x * resolution, frame.y * resolution, width, height, gl.RGBA, gl.UNSIGNED_BYTE, webglPixels)

    const canvasData = canvasBuffer.context.getImageData(0, 0, width, height)

    canvasData.data.set(webglPixels)

    canvasBuffer.context.putImageData(canvasData, 0, 0)

    if (flipY) {
      canvasBuffer.context.scale(1, -1)
      canvasBuffer.context.drawImage(canvasBuffer.canvas, 0, -height)
    }
  }

  return canvasBuffer.canvas
}

WebGLExtract.prototype.pixels = function (this: WebGLExtract, target?: DisplayObjectType | RenderTextureType): Uint8Array {
  const renderer = this.renderer
  let textureBuffer: RenderTargetType | undefined
  let resolution: number
  let frame: Rectangle
  let renderTexture: RenderTextureType | undefined

  if (target) {
    if (target instanceof RenderTexture) {
      renderTexture = target
    } else {
      renderTexture = renderer.generateTexture(target)
    }
  }

  if (renderTexture) {
    textureBuffer = renderTexture.baseTexture._glRenderTargets![renderer.CONTEXT_UID] as RenderTargetType
    resolution = textureBuffer.resolution
    frame = renderTexture.frame
  } else {
    textureBuffer = renderer.rootRenderTarget
    resolution = textureBuffer.resolution

    frame = TEMP_RECT
    frame.width = textureBuffer.size.width
    frame.height = textureBuffer.size.height
  }

  const width = frame.width * resolution
  const height = frame.height * resolution

  const webglPixels = new Uint8Array(BYTES_PER_PIXEL * width * height)

  if (textureBuffer) {
    renderer.bindRenderTarget(textureBuffer)

    const gl = renderer.gl

    gl.readPixels(frame.x * resolution, frame.y * resolution, width, height, gl.RGBA, gl.UNSIGNED_BYTE, webglPixels)
  }

  return webglPixels
}

WebGLExtract.prototype.destroy = function (this: WebGLExtract): void {
  ;(this.renderer as unknown as { extract: unknown }).extract = null
  this.renderer = null as unknown as WebGLRendererType
}

// 注册为 WebGLRenderer 'extract' 插件
WebGLRenderer.registerPlugin('extract', WebGLExtract as never)