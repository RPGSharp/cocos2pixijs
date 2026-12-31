/**
 * PIXI.SpriteRenderer —— WebGL 精灵批处理（对照 pixi.js 21768-22245 行）
 *
 * 顶点布局：aVertexPosition(2f) + aTextureCoord(2 ushorted) + aColor(4 ubyte) + aTextureId(1f) = 20 字节；
 * 分组批处理（纹理/混合模式切换断批）；TICK/TEXTURE_TICK 虚拟绑定槽位管理。
 * 注册为 WebGLRenderer 'sprite' 插件。
 */
import { GLBuffer } from '../../../glCore/GLBuffer'
import type { GLBuffer as GLBufferType } from '../../../glCore/GLBuffer'
import type { VertexArrayObject as VaoType } from '../../../glCore/VertexArrayObject'
import type { Shader as ShaderType } from '../../../shader/Shader'
import type { Sprite as SpriteType } from '../../../display/Sprite'
import type { BaseTexture as BaseTextureType } from '../../../textures/BaseTexture'
import { settings } from '../../../settings'
import { createIndicesForQuads, premultiplyBlendMode, premultiplyTint } from '../../../utils'
import { log2, nextPow2 } from '../../../utils/bit-twiddle'
import { ObjectRenderer } from '../ObjectRenderer'
import type { ObjectRenderer as ObjectRendererType } from '../ObjectRenderer'
import { WebGLRenderer } from '../WebGLRenderer'
import type { WebGLRenderer as WebGLRendererType } from '../WebGLRenderer'
import { checkMaxIfStatmentsInShader } from '../utils/checkMaxIfStatmentsInShader'
import { BatchBuffer } from './BatchBuffer'
import type { BatchBuffer as BatchBufferType } from './BatchBuffer'
import { generateMultiTextureShader } from './generateMultiTextureShader'

let TICK = 0
let TEXTURE_TICK = 0

/** 批处理分组 */
interface BatchGroup {
  textures: BaseTextureType[]
  textureCount: number
  ids: number[]
  size: number
  start: number
  blend: number
}

export interface SpriteRenderer extends ObjectRendererType<WebGLRendererType> {
  vertSize: number
  vertByteSize: number
  size: number
  buffers: BatchBufferType[]
  indices: Uint16Array
  shader: ShaderType | null
  currentIndex: number
  groups: BatchGroup[]
  sprites: SpriteType[]
  vertexBuffers: GLBufferType[]
  vaos: VaoType[]
  vaoMax: number
  vertexCount: number
  MAX_TEXTURES: number
  indexBuffer: GLBufferType
  vao: VaoType
  currentBlendMode: number
  boundTextures: BaseTextureType[]
  onContextChange(): void
  onPrerender(): void
  render(sprite: SpriteType): void
  flush(): void
  start(): void
  stop(): void
  destroy(): void
}

export interface SpriteRendererConstructor {
  new (renderer: WebGLRendererType): SpriteRenderer
  (renderer: WebGLRendererType): void
  prototype: SpriteRenderer
}

export const SpriteRenderer = function (this: SpriteRenderer, renderer: WebGLRendererType) {
  ObjectRenderer.call(this, renderer)

  this.vertSize = 5
  this.vertByteSize = this.vertSize * 4

  this.size = settings.SPRITE_BATCH_SIZE

  this.buffers = []
  for (let i = 1; i <= nextPow2(this.size); i *= 2) {
    this.buffers.push(new BatchBuffer(i * 4 * this.vertByteSize))
  }

  this.indices = createIndicesForQuads(this.size)

  this.shader = null

  this.currentIndex = 0
  this.groups = []

  for (let k = 0; k < this.size; k++) {
    this.groups[k] = { textures: [], textureCount: 0, ids: [], size: 0, start: 0, blend: 0 }
  }

  this.sprites = []

  this.vertexBuffers = []
  this.vaos = []

  this.vaoMax = 2
  this.vertexCount = 0

  this.renderer.on('prerender', this.onPrerender, this)
} as SpriteRendererConstructor

SpriteRenderer.prototype = Object.create(ObjectRenderer.prototype)
SpriteRenderer.prototype.constructor = SpriteRenderer

SpriteRenderer.prototype.onContextChange = function (this: SpriteRenderer): void {
  const gl = this.renderer.gl

  if (this.renderer.legacy) {
    this.MAX_TEXTURES = 1
  } else {
    this.MAX_TEXTURES = Math.min(gl.getParameter(gl.MAX_TEXTURE_IMAGE_UNITS) as number, settings.SPRITE_MAX_TEXTURES)
    this.MAX_TEXTURES = checkMaxIfStatmentsInShader(this.MAX_TEXTURES, gl)
  }

  this.shader = generateMultiTextureShader(gl, this.MAX_TEXTURES)

  this.indexBuffer = GLBuffer.createIndexBuffer(gl, this.indices, gl.STATIC_DRAW)

  this.renderer.bindVao(null)

  const attrs = this.shader.attributes

  for (let i = 0; i < this.vaoMax; i++) {
    const vertexBuffer = (this.vertexBuffers[i] = GLBuffer.createVertexBuffer(gl, undefined, gl.STREAM_DRAW))

    const vao = this.renderer
      .createVao()
      .addIndex(this.indexBuffer)
      .addAttribute(vertexBuffer, attrs.aVertexPosition, gl.FLOAT, false, this.vertByteSize, 0)
      .addAttribute(vertexBuffer, attrs.aTextureCoord, gl.UNSIGNED_SHORT, true, this.vertByteSize, 2 * 4)
      .addAttribute(vertexBuffer, attrs.aColor, gl.UNSIGNED_BYTE, true, this.vertByteSize, 3 * 4)

    if (attrs.aTextureId) {
      vao.addAttribute(vertexBuffer, attrs.aTextureId, gl.FLOAT, false, this.vertByteSize, 4 * 4)
    }

    this.vaos[i] = vao
  }

  this.vao = this.vaos[0]
  this.currentBlendMode = 99999

  this.boundTextures = new Array(this.MAX_TEXTURES)
}

SpriteRenderer.prototype.onPrerender = function (this: SpriteRenderer): void {
  this.vertexCount = 0
}

SpriteRenderer.prototype.render = function (this: SpriteRenderer, sprite: SpriteType): void {
  if (this.currentIndex >= this.size) {
    this.flush()
  }

  // uvs 未就绪则暂不渲染
  if (!sprite._texture._uvs) {
    return
  }

  this.sprites[this.currentIndex++] = sprite
}

SpriteRenderer.prototype.flush = function (this: SpriteRenderer): void {
  if (this.currentIndex === 0) {
    return
  }

  const gl = this.renderer.gl
  const MAX_TEXTURES = this.MAX_TEXTURES

  const np2 = nextPow2(this.currentIndex)
  const log2np2 = log2(np2)
  const buffer = this.buffers[log2np2]

  const sprites = this.sprites
  const groups = this.groups

  const float32View = buffer.float32View
  const uint32View = buffer.uint32View

  const boundTextures = this.boundTextures
  const rendererBoundTextures = this.renderer.boundTextures
  const touch = this.renderer.textureGC.count

  let index = 0
  let nextTexture: BaseTextureType
  let currentTexture: BaseTextureType | null = null
  let groupCount = 1
  let textureCount = 0
  let currentGroup = groups[0]
  let vertexData: Float32Array
  let uvs: Uint32Array
  let blendMode = premultiplyBlendMode[sprites[0]._texture.baseTexture.premultipliedAlpha ? 1 : 0][sprites[0].blendMode]

  currentGroup.textureCount = 0
  currentGroup.start = 0
  currentGroup.blend = blendMode

  TICK++

  let i: number

  // 复制当前绑定纹理
  for (i = 0; i < MAX_TEXTURES; ++i) {
    boundTextures[i] = rendererBoundTextures[i]
    boundTextures[i]._virtalBoundId = i
  }

  for (i = 0; i < this.currentIndex; ++i) {
    const sprite = sprites[i]

    nextTexture = sprite._texture.baseTexture

    const spriteBlendMode = premultiplyBlendMode[Number(nextTexture.premultipliedAlpha)][sprite.blendMode]

    if (blendMode !== spriteBlendMode) {
      blendMode = spriteBlendMode

      // 强制断批
      currentTexture = null
      textureCount = MAX_TEXTURES
      TICK++
    }

    if (currentTexture !== nextTexture) {
      currentTexture = nextTexture

      if (nextTexture._enabled !== TICK) {
        if (textureCount === MAX_TEXTURES) {
          TICK++

          currentGroup.size = i - currentGroup.start

          textureCount = 0

          currentGroup = groups[groupCount++]
          currentGroup.blend = blendMode
          currentGroup.textureCount = 0
          currentGroup.start = i
        }

        nextTexture.touched = touch

        if (nextTexture._virtalBoundId === -1) {
          for (let j = 0; j < MAX_TEXTURES; ++j) {
            const tIndex = (j + TEXTURE_TICK) % MAX_TEXTURES

            const t = boundTextures[tIndex]

            if (t._enabled !== TICK) {
              TEXTURE_TICK++

              t._virtalBoundId = -1

              nextTexture._virtalBoundId = tIndex

              boundTextures[tIndex] = nextTexture
              break
            }
          }
        }

        nextTexture._enabled = TICK

        currentGroup.textureCount++
        currentGroup.ids[textureCount] = nextTexture._virtalBoundId
        currentGroup.textures[textureCount++] = nextTexture
      }
    }

    vertexData = sprite.vertexData

    uvs = sprite._texture._uvs!.uvsUint32

    if (this.renderer.roundPixels) {
      const resolution = this.renderer.resolution

      float32View[index] = ((vertexData[0] * resolution) | 0) / resolution
      float32View[index + 1] = ((vertexData[1] * resolution) | 0) / resolution

      float32View[index + 5] = ((vertexData[2] * resolution) | 0) / resolution
      float32View[index + 6] = ((vertexData[3] * resolution) | 0) / resolution

      float32View[index + 10] = ((vertexData[4] * resolution) | 0) / resolution
      float32View[index + 11] = ((vertexData[5] * resolution) | 0) / resolution

      float32View[index + 15] = ((vertexData[6] * resolution) | 0) / resolution
      float32View[index + 16] = ((vertexData[7] * resolution) | 0) / resolution
    } else {
      float32View[index] = vertexData[0]
      float32View[index + 1] = vertexData[1]

      float32View[index + 5] = vertexData[2]
      float32View[index + 6] = vertexData[3]

      float32View[index + 10] = vertexData[4]
      float32View[index + 11] = vertexData[5]

      float32View[index + 15] = vertexData[6]
      float32View[index + 16] = vertexData[7]
    }

    uint32View[index + 2] = uvs[0]
    uint32View[index + 7] = uvs[1]
    uint32View[index + 12] = uvs[2]
    uint32View[index + 17] = uvs[3]

    const alpha = Math.min(sprite.worldAlpha, 1.0)
    const argb = alpha < 1.0 && nextTexture.premultipliedAlpha ? premultiplyTint(sprite._tintRGB, alpha) : sprite._tintRGB + ((alpha * 255) << 24)

    uint32View[index + 3] = uint32View[index + 8] = uint32View[index + 13] = uint32View[index + 18] = argb
    float32View[index + 4] = float32View[index + 9] = float32View[index + 14] = float32View[index + 19] = nextTexture._virtalBoundId

    index += 20
  }

  currentGroup.size = i - currentGroup.start

  if (!settings.CAN_UPLOAD_SAME_BUFFER) {
    // iOS 性能：单帧内避免重复上传同一缓冲
    if (this.vaoMax <= this.vertexCount) {
      this.vaoMax++

      const attrs = this.shader!.attributes

      const vertexBuffer = (this.vertexBuffers[this.vertexCount] = GLBuffer.createVertexBuffer(gl, undefined, gl.STREAM_DRAW))

      const vao = this.renderer
        .createVao()
        .addIndex(this.indexBuffer)
        .addAttribute(vertexBuffer, attrs.aVertexPosition, gl.FLOAT, false, this.vertByteSize, 0)
        .addAttribute(vertexBuffer, attrs.aTextureCoord, gl.UNSIGNED_SHORT, true, this.vertByteSize, 2 * 4)
        .addAttribute(vertexBuffer, attrs.aColor, gl.UNSIGNED_BYTE, true, this.vertByteSize, 3 * 4)

      if (attrs.aTextureId) {
        vao.addAttribute(vertexBuffer, attrs.aTextureId, gl.FLOAT, false, this.vertByteSize, 4 * 4)
      }

      this.vaos[this.vertexCount] = vao
    }

    this.renderer.bindVao(this.vaos[this.vertexCount])

    this.vertexBuffers[this.vertexCount].upload(buffer.vertices, 0, false)

    this.vertexCount++
  } else {
    this.vertexBuffers[this.vertexCount].upload(buffer.vertices, 0, true)
  }

  for (i = 0; i < MAX_TEXTURES; ++i) {
    rendererBoundTextures[i]._virtalBoundId = -1
  }

  // 渲染分组
  for (i = 0; i < groupCount; ++i) {
    const group = groups[i]
    const groupTextureCount = group.textureCount

    for (let j = 0; j < groupTextureCount; j++) {
      currentTexture = group.textures[j]

      if (rendererBoundTextures[group.ids[j]] !== currentTexture) {
        this.renderer.bindTexture(currentTexture, group.ids[j], true)
      }

      currentTexture._virtalBoundId = -1
    }

    this.renderer.state.setBlendMode(group.blend)

    gl.drawElements(gl.TRIANGLES, group.size * 6, gl.UNSIGNED_SHORT, group.start * 6 * 2)
  }

  this.currentIndex = 0
}

SpriteRenderer.prototype.start = function (this: SpriteRenderer): void {
  this.renderer.bindShader(this.shader!)

  if (settings.CAN_UPLOAD_SAME_BUFFER) {
    this.renderer.bindVao(this.vaos[this.vertexCount])

    this.vertexBuffers[this.vertexCount].bind()
  }
}

SpriteRenderer.prototype.stop = function (this: SpriteRenderer): void {
  this.flush()
}

SpriteRenderer.prototype.destroy = function (this: SpriteRenderer): void {
  for (let i = 0; i < this.vaoMax; i++) {
    if (this.vertexBuffers[i]) {
      this.vertexBuffers[i].destroy()
    }
    if (this.vaos[i]) {
      this.vaos[i].destroy()
    }
  }

  if (this.indexBuffer) {
    this.indexBuffer.destroy()
  }

  this.renderer.off('prerender', this.onPrerender, this)

  ObjectRenderer.prototype.destroy.call(this)

  if (this.shader) {
    this.shader.destroy()
    this.shader = null
  }

  this.vertexBuffers = null as unknown as GLBufferType[]
  this.vaos = null as unknown as VaoType[]
  this.indexBuffer = null as unknown as GLBufferType
  this.indices = null as unknown as Uint16Array

  this.sprites = null as unknown as SpriteType[]

  for (let i = 0; i < this.buffers.length; ++i) {
    this.buffers[i].destroy()
  }
}

// 注册为 WebGLRenderer 'sprite' 插件
WebGLRenderer.registerPlugin('sprite', SpriteRenderer as never)