/**
 * PIXI.glCore.VertexArrayObject —— VAO（对照 pixi.js 795-1044 行）
 *
 * FORCE_NATIVE=true（rpg_core.js 加载时设置）→ 跳过 OES 扩展走模拟路径；
 * draw 有索引时字节偏移 (start||0)*2（UNSIGNED_SHORT）。
 */
import type { GLBuffer as GLBufferType } from './GLBuffer'

/** 顶点属性状态（WebGLState 提供） */
export interface AttribState {
  tempAttribState: boolean[]
  attribState: boolean[]
}

/** VAO 属性记录 */
export interface VaoAttribute {
  buffer: GLBufferType
  attribute: { location: number; size: number; type?: string }
  location: number
  type: number
  normalized: boolean
  stride: number
  start: number
}

/**
 * 启用/禁用顶点属性数组（对照 pixi.js 1109-1154 行）
 */
export function setVertexAttribArrays(gl: WebGLRenderingContext, attribs: VaoAttribute[], state?: AttribState | null): void {
  let i: number

  if (state) {
    const tempAttribState = state.tempAttribState
    const attribState = state.attribState

    for (i = 0; i < tempAttribState.length; i++) {
      tempAttribState[i] = false
    }

    for (i = 0; i < attribs.length; i++) {
      tempAttribState[attribs[i].attribute.location] = true
    }

    for (i = 0; i < attribState.length; i++) {
      if (attribState[i] !== tempAttribState[i]) {
        attribState[i] = tempAttribState[i]

        if (state.attribState[i]) {
          gl.enableVertexAttribArray(i)
        } else {
          gl.disableVertexAttribArray(i)
        }
      }
    }
  } else {
    for (i = 0; i < attribs.length; i++) {
      gl.enableVertexAttribArray(attribs[i].attribute.location)
    }
  }
}

/** OES VAO 扩展最小接口 */
interface NativeVaoExtension {
  createVertexArrayOES(): unknown
  bindVertexArrayOES(vao: unknown): void
  deleteVertexArrayOES(vao: unknown): void
}

export interface VertexArrayObject {
  nativeVaoExtension: NativeVaoExtension | null
  nativeVao: unknown
  nativeState: AttribState | null
  gl: WebGLRenderingContext
  attributes: VaoAttribute[]
  indexBuffer: GLBufferType | null
  dirty: boolean
  bind(): VertexArrayObject
  unbind(): VertexArrayObject
  activate(): VertexArrayObject
  addAttribute(buffer: GLBufferType, attribute: VaoAttribute['attribute'], type?: number, normalized?: boolean, stride?: number, start?: number): VertexArrayObject
  addIndex(buffer: GLBufferType): VertexArrayObject
  clear(): VertexArrayObject
  draw(type: number, size?: number, start?: number): VertexArrayObject
  destroy(): void
  getSize(): number
}

export interface VertexArrayObjectConstructor {
  new (gl: WebGLRenderingContext, state?: AttribState | null): VertexArrayObject
  (gl: WebGLRenderingContext, state?: AttribState | null): void
  prototype: VertexArrayObject
  /** 强制模拟路径（rpg_core.js 设置为 true） */
  FORCE_NATIVE: boolean
}

export const VertexArrayObject = function (this: VertexArrayObject, gl: WebGLRenderingContext, state?: AttribState | null) {
  this.nativeVaoExtension = null

  if (!VertexArrayObject.FORCE_NATIVE) {
    this.nativeVaoExtension = (gl.getExtension('OES_vertex_array_object') ||
      gl.getExtension('MOZ_OES_vertex_array_object') ||
      gl.getExtension('WEBKIT_OES_vertex_array_object')) as NativeVaoExtension | null
  }

  this.nativeState = state || null

  if (this.nativeVaoExtension) {
    this.nativeVao = this.nativeVaoExtension.createVertexArrayOES()

    const maxAttribs = gl.getParameter(gl.MAX_VERTEX_ATTRIBS) as number

    // 原生 VAO 自带属性状态
    this.nativeState = {
      tempAttribState: new Array(maxAttribs),
      attribState: new Array(maxAttribs),
    }
  }

  this.gl = gl
  this.attributes = []
  this.indexBuffer = null
  this.dirty = false
} as VertexArrayObjectConstructor

VertexArrayObject.FORCE_NATIVE = false

VertexArrayObject.prototype.bind = function (this: VertexArrayObject): VertexArrayObject {
  if (this.nativeVao) {
    this.nativeVaoExtension!.bindVertexArrayOES(this.nativeVao)

    if (this.dirty) {
      this.dirty = false
      this.activate()
    }
  } else {
    this.activate()
  }

  return this
}

VertexArrayObject.prototype.unbind = function (this: VertexArrayObject): VertexArrayObject {
  if (this.nativeVao) {
    this.nativeVaoExtension!.bindVertexArrayOES(null)
  }

  return this
}

VertexArrayObject.prototype.activate = function (this: VertexArrayObject): VertexArrayObject {
  const gl = this.gl
  let lastBuffer: GLBufferType | null = null

  for (let i = 0; i < this.attributes.length; i++) {
    const attrib = this.attributes[i]

    if (lastBuffer !== attrib.buffer) {
      attrib.buffer.bind()
      lastBuffer = attrib.buffer
    }

    gl.vertexAttribPointer(attrib.attribute.location, attrib.attribute.size, attrib.type || gl.FLOAT, attrib.normalized || false, attrib.stride || 0, attrib.start || 0)
  }

  setVertexAttribArrays(gl, this.attributes, this.nativeState)

  if (this.indexBuffer) {
    this.indexBuffer.bind()
  }

  return this
}

VertexArrayObject.prototype.addAttribute = function (
  this: VertexArrayObject,
  buffer: GLBufferType,
  attribute: VaoAttribute['attribute'],
  type?: number,
  normalized?: boolean,
  stride?: number,
  start?: number,
): VertexArrayObject {
  this.attributes.push({
    buffer,
    attribute,
    location: attribute.location,
    type: type || this.gl.FLOAT,
    normalized: normalized || false,
    stride: stride || 0,
    start: start || 0,
  })

  this.dirty = true

  return this
}

VertexArrayObject.prototype.addIndex = function (this: VertexArrayObject, buffer: GLBufferType): VertexArrayObject {
  this.indexBuffer = buffer
  this.dirty = true

  return this
}

VertexArrayObject.prototype.clear = function (this: VertexArrayObject): VertexArrayObject {
  if (this.nativeVao) {
    this.nativeVaoExtension!.bindVertexArrayOES(this.nativeVao)
  }

  this.attributes.length = 0
  this.indexBuffer = null

  return this
}

VertexArrayObject.prototype.draw = function (this: VertexArrayObject, type: number, size?: number, start?: number): VertexArrayObject {
  const gl = this.gl

  if (this.indexBuffer) {
    // UNSIGNED_SHORT → 字节偏移 *2
    gl.drawElements(type, size || (this.indexBuffer.data as Uint16Array).length, gl.UNSIGNED_SHORT, (start || 0) * 2)
  } else {
    gl.drawArrays(type, start || 0, size || this.getSize())
  }

  return this
}

VertexArrayObject.prototype.destroy = function (this: VertexArrayObject): void {
  this.gl = null as unknown as WebGLRenderingContext
  this.indexBuffer = null
  this.attributes = null as unknown as VaoAttribute[]
  this.nativeState = null

  if (this.nativeVao) {
    this.nativeVaoExtension!.deleteVertexArrayOES(this.nativeVao)
  }

  this.nativeVaoExtension = null
  this.nativeVao = null
}

VertexArrayObject.prototype.getSize = function (this: VertexArrayObject): number {
  const attrib = this.attributes[0]

  return (attrib.buffer.data as ArrayBufferView).byteLength / 4 / ((attrib.stride / 4) || attrib.attribute.size)
}