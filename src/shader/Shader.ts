/**
 * PIXI.Shader —— Pixi 着色器包装（对照 pixi.js 8134-8175 行）
 *
 * 继承 glCore.GLShader，按 settings.PRECISION_VERTEX/FRAGMENT 补 precision。
 * pixi-tilemap 的 TilemapShader/RectTileShader/SquareTileShader 与
 * pixi-picture 的 PictureShader 均继承本类（_super.call 模式）。
 */
import { GLShader } from '../glCore/GLShader'
import type { GLShader as GLShaderType } from '../glCore/GLShader'
import { settings } from '../settings'

/** 补 precision（数组源首行非 precision 时插入） */
export function checkPrecision(src: string | string[], def: string): string | string[] {
  if (src instanceof Array) {
    if (src[0].substring(0, 9) !== 'precision') {
      const copy = src.slice(0)

      copy.unshift('precision ' + def + ' float;')

      return copy
    }
  } else if (src.substring(0, 9) !== 'precision') {
    return 'precision ' + def + ' float;\n' + src
  }

  return src
}

export interface Shader extends GLShaderType {}

export interface ShaderConstructor {
  new (gl: WebGLRenderingContext, vertexSrc: string | string[], fragmentSrc: string | string[]): Shader
  (gl: WebGLRenderingContext, vertexSrc: string | string[], fragmentSrc: string | string[]): void
  prototype: Shader
}

export const Shader = function (
  this: Shader,
  gl: WebGLRenderingContext,
  vertexSrc: string | string[],
  fragmentSrc: string | string[],
) {
  const vert = checkPrecision(vertexSrc, settings.PRECISION_VERTEX)
  const frag = checkPrecision(fragmentSrc, settings.PRECISION_FRAGMENT)

  GLShader.call(this, gl, vert as string, frag as string)
} as ShaderConstructor

Shader.prototype = Object.create(GLShader.prototype)
Shader.prototype.constructor = Shader