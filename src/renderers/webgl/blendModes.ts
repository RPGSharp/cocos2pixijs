/**
 * WebGL 混合/绘制模式映射（对照 pixi.js 20312-20373 行）
 */
import { BLEND_MODES, DRAW_MODES } from '../../const'

/** 混合模式 → GL blendFunc 参数（预乘 alpha；NPM 变体用 blendFuncSeparate） */
export function mapWebGLBlendModesToPixi(gl: WebGLRenderingContext, array: number[][] = []): number[][] {
  array[BLEND_MODES.NORMAL] = [gl.ONE, gl.ONE_MINUS_SRC_ALPHA]
  array[BLEND_MODES.ADD] = [gl.ONE, gl.DST_ALPHA]
  array[BLEND_MODES.MULTIPLY] = [gl.DST_COLOR, gl.ONE_MINUS_SRC_ALPHA]
  array[BLEND_MODES.SCREEN] = [gl.ONE, gl.ONE_MINUS_SRC_COLOR]
  array[BLEND_MODES.OVERLAY] = [gl.ONE, gl.ONE_MINUS_SRC_ALPHA]
  array[BLEND_MODES.DARKEN] = [gl.ONE, gl.ONE_MINUS_SRC_ALPHA]
  array[BLEND_MODES.LIGHTEN] = [gl.ONE, gl.ONE_MINUS_SRC_ALPHA]
  array[BLEND_MODES.COLOR_DODGE] = [gl.ONE, gl.ONE_MINUS_SRC_ALPHA]
  array[BLEND_MODES.COLOR_BURN] = [gl.ONE, gl.ONE_MINUS_SRC_ALPHA]
  array[BLEND_MODES.HARD_LIGHT] = [gl.ONE, gl.ONE_MINUS_SRC_ALPHA]
  array[BLEND_MODES.SOFT_LIGHT] = [gl.ONE, gl.ONE_MINUS_SRC_ALPHA]
  array[BLEND_MODES.DIFFERENCE] = [gl.ONE, gl.ONE_MINUS_SRC_ALPHA]
  array[BLEND_MODES.EXCLUSION] = [gl.ONE, gl.ONE_MINUS_SRC_ALPHA]
  array[BLEND_MODES.HUE] = [gl.ONE, gl.ONE_MINUS_SRC_ALPHA]
  array[BLEND_MODES.SATURATION] = [gl.ONE, gl.ONE_MINUS_SRC_ALPHA]
  array[BLEND_MODES.COLOR] = [gl.ONE, gl.ONE_MINUS_SRC_ALPHA]
  array[BLEND_MODES.LUMINOSITY] = [gl.ONE, gl.ONE_MINUS_SRC_ALPHA]

  // 非预乘变体
  array[BLEND_MODES.NORMAL_NPM] = [gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA]
  array[BLEND_MODES.ADD_NPM] = [gl.SRC_ALPHA, gl.DST_ALPHA, gl.ONE, gl.DST_ALPHA]
  array[BLEND_MODES.SCREEN_NPM] = [gl.SRC_ALPHA, gl.ONE_MINUS_SRC_COLOR, gl.ONE, gl.ONE_MINUS_SRC_COLOR]

  return array
}

/** 绘制模式 → GL 常量 */
export function mapWebGLDrawModesToPixi(gl: WebGLRenderingContext, object: Record<number, number> = {}): Record<number, number> {
  object[DRAW_MODES.POINTS] = gl.POINTS
  object[DRAW_MODES.LINES] = gl.LINES
  object[DRAW_MODES.LINE_LOOP] = gl.LINE_LOOP
  object[DRAW_MODES.LINE_STRIP] = gl.LINE_STRIP
  object[DRAW_MODES.TRIANGLES] = gl.TRIANGLES
  object[DRAW_MODES.TRIANGLE_STRIP] = gl.TRIANGLE_STRIP
  object[DRAW_MODES.TRIANGLE_FAN] = gl.TRIANGLE_FAN

  return object
}