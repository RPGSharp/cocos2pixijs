/**
 * PrimitiveShader —— Graphics 图元 shader（对照 pixi.js 12767-12784 行）
 */
import { Shader } from '../../../shader/Shader'
import type { Shader as ShaderType } from '../../../shader/Shader'

const PRIM_VERT = [
  'attribute vec2 aVertexPosition;',
  'attribute vec4 aColor;',
  'uniform mat3 translationMatrix;',
  'uniform mat3 projectionMatrix;',
  'uniform float alpha;',
  'uniform vec3 tint;',
  'varying vec4 vColor;',
  'void main(void){',
  '   gl_Position = vec4((projectionMatrix * translationMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);',
  '   vColor = aColor * vec4(tint * alpha, alpha);',
  '}',
].join('\n')

const PRIM_FRAG = ['varying vec4 vColor;', 'void main(void){', '   gl_FragColor = vColor;', '}'].join('\n')

export interface PrimitiveShader extends ShaderType {}

export interface PrimitiveShaderConstructor {
  new (gl: WebGLRenderingContext): PrimitiveShader
  (gl: WebGLRenderingContext): void
  prototype: PrimitiveShader
}

export const PrimitiveShader = function (this: PrimitiveShader, gl: WebGLRenderingContext) {
  Shader.call(this, gl, PRIM_VERT, PRIM_FRAG)
} as PrimitiveShaderConstructor

PrimitiveShader.prototype = Object.create(Shader.prototype)
PrimitiveShader.prototype.constructor = PrimitiveShader