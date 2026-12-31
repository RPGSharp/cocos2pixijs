/**
 * PIXI.glCore.GLTexture —— WebGL 纹理（对照 pixi.js 460-780 行）
 *
 * 保留库读取 _glTextures[uid] 的 {gl,texture,format,type} 字段；
 * upload 按尺寸变化选择 texImage2D/texSubImage2D。
 */

let FLOATING_POINT_AVAILABLE = false

/** 纹理源类型 */
export type GLTextureSource = TexImageSource & { videoWidth?: number; videoHeight?: number }

export interface GLTexture {
  gl: WebGLRenderingContext
  texture: WebGLTexture
  mipmap: boolean
  premultiplyAlpha: boolean
  width: number
  height: number
  format: number
  type: number
  upload(source: GLTextureSource): void
  uploadData(data: ArrayBufferView | null, width: number, height: number): void
  bind(location?: number): void
  unbind(): void
  minFilter(linear: boolean): void
  magFilter(linear: boolean): void
  enableMipmap(): void
  enableLinearScaling(): void
  enableNearestScaling(): void
  enableWrapClamp(): void
  enableWrapRepeat(): void
  enableWrapMirrorRepeat(): void
  destroy(): void
}

export interface GLTextureConstructor {
  new (gl: WebGLRenderingContext, width?: number, height?: number, format?: number, type?: number): GLTexture
  (gl: WebGLRenderingContext, width?: number, height?: number, format?: number, type?: number): void
  prototype: GLTexture
  fromSource(gl: WebGLRenderingContext, source: GLTextureSource, premultiplyAlpha?: boolean): GLTexture
  fromData(gl: WebGLRenderingContext, data: ArrayBufferView | null, width: number, height: number): GLTexture
}

export const GLTexture = function (
  this: GLTexture,
  gl: WebGLRenderingContext,
  width?: number,
  height?: number,
  format?: number,
  type?: number,
) {
  this.gl = gl
  this.texture = gl.createTexture()!

  this.mipmap = false
  this.premultiplyAlpha = false

  this.width = width || -1
  this.height = height || -1

  this.format = format || gl.RGBA
  this.type = type || gl.UNSIGNED_BYTE
} as GLTextureConstructor

GLTexture.prototype.upload = function (this: GLTexture, source: GLTextureSource): void {
  this.bind()

  const gl = this.gl

  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, this.premultiplyAlpha ? 1 : 0)

  const newWidth = source.videoWidth || (source as HTMLImageElement).width
  const newHeight = source.videoHeight || (source as HTMLImageElement).height

  if (newHeight !== this.height || newWidth !== this.width) {
    gl.texImage2D(gl.TEXTURE_2D, 0, this.format, this.format, this.type, source)
  } else {
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, this.format, this.type, source)
  }

  this.width = newWidth
  this.height = newHeight
}

GLTexture.prototype.uploadData = function (this: GLTexture, data: ArrayBufferView | null, width: number, height: number): void {
  this.bind()

  const gl = this.gl

  if (data instanceof Float32Array) {
    if (!FLOATING_POINT_AVAILABLE) {
      const ext = gl.getExtension('OES_texture_float')

      if (ext) {
        FLOATING_POINT_AVAILABLE = true
      } else {
        throw new Error('floating point textures not available')
      }
    }

    this.type = gl.FLOAT
  } else {
    this.type = this.type || gl.UNSIGNED_BYTE
  }

  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, this.premultiplyAlpha ? 1 : 0)

  if (width !== this.width || height !== this.height) {
    gl.texImage2D(gl.TEXTURE_2D, 0, this.format, width, height, 0, this.format, this.type, data)
  } else {
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, width, height, this.format, this.type, data)
  }

  this.width = width
  this.height = height
}

GLTexture.prototype.bind = function (this: GLTexture, location?: number): void {
  const gl = this.gl

  if (location !== undefined) {
    gl.activeTexture(gl.TEXTURE0 + location)
  }

  gl.bindTexture(gl.TEXTURE_2D, this.texture)
}

GLTexture.prototype.unbind = function (this: GLTexture): void {
  this.gl.bindTexture(this.gl.TEXTURE_2D, null)
}

GLTexture.prototype.minFilter = function (this: GLTexture, linear: boolean): void {
  const gl = this.gl

  this.bind()

  if (this.mipmap) {
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, linear ? gl.LINEAR_MIPMAP_LINEAR : gl.NEAREST_MIPMAP_NEAREST)
  } else {
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, linear ? gl.LINEAR : gl.NEAREST)
  }
}

GLTexture.prototype.magFilter = function (this: GLTexture, linear: boolean): void {
  const gl = this.gl

  this.bind()

  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, linear ? gl.LINEAR : gl.NEAREST)
}

GLTexture.prototype.enableMipmap = function (this: GLTexture): void {
  const gl = this.gl

  this.bind()

  this.mipmap = true

  gl.generateMipmap(gl.TEXTURE_2D)
}

GLTexture.prototype.enableLinearScaling = function (this: GLTexture): void {
  this.minFilter(true)
  this.magFilter(true)
}

GLTexture.prototype.enableNearestScaling = function (this: GLTexture): void {
  this.minFilter(false)
  this.magFilter(false)
}

GLTexture.prototype.enableWrapClamp = function (this: GLTexture): void {
  const gl = this.gl

  this.bind()

  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
}

GLTexture.prototype.enableWrapRepeat = function (this: GLTexture): void {
  const gl = this.gl

  this.bind()

  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT)
}

GLTexture.prototype.enableWrapMirrorRepeat = function (this: GLTexture): void {
  const gl = this.gl

  this.bind()

  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.MIRRORED_REPEAT)
}

GLTexture.prototype.destroy = function (this: GLTexture): void {
  this.gl.deleteTexture(this.texture)
}

GLTexture.fromSource = function (gl: WebGLRenderingContext, source: GLTextureSource, premultiplyAlpha?: boolean): GLTexture {
  const texture = new GLTexture(gl)

  texture.premultiplyAlpha = premultiplyAlpha || false
  texture.upload(source)

  return texture
}

GLTexture.fromData = function (gl: WebGLRenderingContext, data: ArrayBufferView | null, width: number, height: number): GLTexture {
  const texture = new GLTexture(gl)

  texture.uploadData(data, width, height)

  return texture
}