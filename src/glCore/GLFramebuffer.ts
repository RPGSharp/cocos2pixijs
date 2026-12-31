/**
 * PIXI.glCore.GLFramebuffer —— WebGL 帧缓冲（对照 pixi.js 142-352 行）
 */
import { GLTexture } from './GLTexture'
import type { GLTexture as GLTextureType } from './GLTexture'

export interface GLFramebuffer {
  gl: WebGLRenderingContext
  framebuffer: WebGLFramebuffer
  stencil: WebGLRenderbuffer | null
  texture: GLTextureType | null
  width: number
  height: number
  enableTexture(texture?: GLTextureType): void
  enableStencil(): void
  clear(r: number, g: number, b: number, a: number): void
  bind(): void
  unbind(): void
  resize(width: number, height: number): void
  destroy(): void
}

export interface GLFramebufferConstructor {
  new (gl: WebGLRenderingContext, width?: number, height?: number): GLFramebuffer
  (gl: WebGLRenderingContext, width?: number, height?: number): void
  prototype: GLFramebuffer
  createRGBA(gl: WebGLRenderingContext, width: number, height: number, data?: ArrayBufferView | null): GLFramebuffer
  createFloat32(gl: WebGLRenderingContext, width: number, height: number, data?: ArrayBufferView | null): GLFramebuffer
}

export const GLFramebuffer = function (this: GLFramebuffer, gl: WebGLRenderingContext, width?: number, height?: number) {
  this.gl = gl
  this.framebuffer = gl.createFramebuffer()!
  this.stencil = null
  this.texture = null

  this.width = width || 100
  this.height = height || 100
} as GLFramebufferConstructor

GLFramebuffer.prototype.enableTexture = function (this: GLFramebuffer, texture?: GLTextureType): void {
  const gl = this.gl

  this.texture = texture || new GLTexture(gl)

  this.texture.bind()

  this.bind()

  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.texture.texture, 0)
}

GLFramebuffer.prototype.enableStencil = function (this: GLFramebuffer): void {
  if (this.stencil) {
    return
  }

  const gl = this.gl

  this.stencil = gl.createRenderbuffer()

  gl.bindRenderbuffer(gl.RENDERBUFFER, this.stencil)
  gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_STENCIL_ATTACHMENT, gl.RENDERBUFFER, this.stencil)
  gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_STENCIL, this.width, this.height)
}

GLFramebuffer.prototype.clear = function (this: GLFramebuffer, r: number, g: number, b: number, a: number): void {
  const gl = this.gl

  gl.clearColor(r, g, b, a)
  this.bind()
  gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
}

GLFramebuffer.prototype.bind = function (this: GLFramebuffer): void {
  this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, this.framebuffer)
}

GLFramebuffer.prototype.unbind = function (this: GLFramebuffer): void {
  this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, null)
}

GLFramebuffer.prototype.resize = function (this: GLFramebuffer, width: number, height: number): void {
  const gl = this.gl

  this.width = width
  this.height = height

  if (this.texture) {
    this.texture.uploadData(null, width, height)
  }

  if (this.stencil) {
    gl.bindRenderbuffer(gl.RENDERBUFFER, this.stencil)
    gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_STENCIL, width, height)
  }
}

GLFramebuffer.prototype.destroy = function (this: GLFramebuffer): void {
  const gl = this.gl

  if (this.texture) {
    this.texture.destroy()
  }

  gl.deleteFramebuffer(this.framebuffer)

  this.gl = null as unknown as WebGLRenderingContext
  this.stencil = null
  this.texture = null
}

GLFramebuffer.createRGBA = function (gl: WebGLRenderingContext, width: number, height: number, data?: ArrayBufferView | null): GLFramebuffer {
  const texture = GLTexture.fromData(gl, data || null, width, height)

  texture.enableNearestScaling()
  texture.enableWrapClamp()

  const fbo = new GLFramebuffer(gl, width, height)

  fbo.enableTexture(texture)
  fbo.unbind()

  return fbo
}

GLFramebuffer.createFloat32 = function (gl: WebGLRenderingContext, width: number, height: number, data?: ArrayBufferView | null): GLFramebuffer {
  const texture = GLTexture.fromData(gl, data || null, width, height)

  texture.enableNearestScaling()
  texture.enableWrapClamp()

  const fbo = new GLFramebuffer(gl, width, height)

  fbo.enableTexture(texture)
  fbo.unbind()

  return fbo
}