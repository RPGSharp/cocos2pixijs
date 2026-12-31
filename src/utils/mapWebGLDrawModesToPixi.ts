/**
 * WebGL 绘制模式映射（对照 pixi.js 20361-20373 行）
 */
import { DRAW_MODES } from '../const'

/** 提供 GL 常量的上下文结构 */
export interface GLDrawConstants {
  POINTS: number
  LINES: number
  LINE_LOOP: number
  LINE_STRIP: number
  TRIANGLES: number
  TRIANGLE_STRIP: number
  TRIANGLE_FAN: number
}

export function mapWebGLDrawModesToPixi(gl: GLDrawConstants, object: Record<number, number> = {}): Record<number, number> {
  object[DRAW_MODES.POINTS] = gl.POINTS
  object[DRAW_MODES.LINES] = gl.LINES
  object[DRAW_MODES.LINE_LOOP] = gl.LINE_LOOP
  object[DRAW_MODES.LINE_STRIP] = gl.LINE_STRIP
  object[DRAW_MODES.TRIANGLES] = gl.TRIANGLES
  object[DRAW_MODES.TRIANGLE_STRIP] = gl.TRIANGLE_STRIP
  object[DRAW_MODES.TRIANGLE_FAN] = gl.TRIANGLE_FAN

  return object
}