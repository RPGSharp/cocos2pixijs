/**
 * PIXI.glCore.GLShader —— WebGL 着色器（对照 pixi.js 373-445 行）
 *
 * 编译 → 提取属性 → 提取 uniform → 生成即时上传的 uniforms 访问对象。
 * 编译走 API 层忠实移植的 compileProgram（glCore 属稳定契约面，
 * 与后端 cc.GLProgram 原语并存；后者供后端内部/扩展使用）。
 */
import {
  compileProgram,
  extractAttributes,
  extractUniforms,
  generateUniformAccessObject,
  setPrecision,
} from './shader'
import type { ShaderAttribute, UniformAccessObject, UniformData } from './shader'

export interface GLShader {
  gl: WebGLRenderingContext
  program: WebGLProgram
  attributes: Record<string, ShaderAttribute>
  uniformData: Record<string, UniformData>
  uniforms: UniformAccessObject
  bind(): void
  destroy(): void
}

export interface GLShaderConstructor {
  new (
    gl: WebGLRenderingContext,
    vertexSrc: string,
    fragmentSrc: string,
    precision?: string,
    attributeLocations?: Record<string, number>,
  ): GLShader
  (
    gl: WebGLRenderingContext,
    vertexSrc: string,
    fragmentSrc: string,
    precision?: string,
    attributeLocations?: Record<string, number>,
  ): void
  prototype: GLShader
}

export const GLShader = function (
  this: GLShader,
  gl: WebGLRenderingContext,
  vertexSrc: string,
  fragmentSrc: string,
  precision?: string,
  attributeLocations?: Record<string, number>,
) {
  this.gl = gl

  if (precision) {
    vertexSrc = setPrecision(vertexSrc, precision)
    fragmentSrc = setPrecision(fragmentSrc, precision)
  }

  this.program = compileProgram(gl, vertexSrc, fragmentSrc, attributeLocations)!

  this.attributes = extractAttributes(gl, this.program)
  this.uniformData = extractUniforms(gl, this.program)
  this.uniforms = generateUniformAccessObject(gl, this.uniformData)
} as GLShaderConstructor

GLShader.prototype.bind = function (this: GLShader): void {
  this.gl.useProgram(this.program)
}

GLShader.prototype.destroy = function (this: GLShader): void {
  this.attributes = null as unknown as Record<string, ShaderAttribute>
  this.uniformData = null as unknown as Record<string, UniformData>
  this.uniforms = null as unknown as UniformAccessObject

  const gl = this.gl

  gl.deleteProgram(this.program)
}