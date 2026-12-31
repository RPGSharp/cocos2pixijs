/**
 * Canvas 混合模式映射（对照 pixi.js 16730-16777 行）
 *
 * 不支持新混合模式的浏览器全部退化为 source-over（NORMAL/ADD 除外）。
 */
import { BLEND_MODES } from '../const'
import { canUseNewCanvasBlendModes } from './canUseNewCanvasBlendModes'

export function mapCanvasBlendModesToPixi(array: string[] = []): string[] {
  if (canUseNewCanvasBlendModes()) {
    array[BLEND_MODES.NORMAL] = 'source-over'
    array[BLEND_MODES.ADD] = 'lighter'
    array[BLEND_MODES.MULTIPLY] = 'multiply'
    array[BLEND_MODES.SCREEN] = 'screen'
    array[BLEND_MODES.OVERLAY] = 'overlay'
    array[BLEND_MODES.DARKEN] = 'darken'
    array[BLEND_MODES.LIGHTEN] = 'lighten'
    array[BLEND_MODES.COLOR_DODGE] = 'color-dodge'
    array[BLEND_MODES.COLOR_BURN] = 'color-burn'
    array[BLEND_MODES.HARD_LIGHT] = 'hard-light'
    array[BLEND_MODES.SOFT_LIGHT] = 'soft-light'
    array[BLEND_MODES.DIFFERENCE] = 'difference'
    array[BLEND_MODES.EXCLUSION] = 'exclusion'
    array[BLEND_MODES.HUE] = 'hue'
    array[BLEND_MODES.SATURATION] = 'saturate'
    array[BLEND_MODES.COLOR] = 'color'
    array[BLEND_MODES.LUMINOSITY] = 'luminosity'
  } else {
    // 浏览器不支持新混合模式时退化
    array[BLEND_MODES.NORMAL] = 'source-over'
    array[BLEND_MODES.ADD] = 'lighter'
    array[BLEND_MODES.MULTIPLY] = 'source-over'
    array[BLEND_MODES.SCREEN] = 'source-over'
    array[BLEND_MODES.OVERLAY] = 'source-over'
    array[BLEND_MODES.DARKEN] = 'source-over'
    array[BLEND_MODES.LIGHTEN] = 'source-over'
    array[BLEND_MODES.COLOR_DODGE] = 'source-over'
    array[BLEND_MODES.COLOR_BURN] = 'source-over'
    array[BLEND_MODES.HARD_LIGHT] = 'source-over'
    array[BLEND_MODES.SOFT_LIGHT] = 'source-over'
    array[BLEND_MODES.DIFFERENCE] = 'source-over'
    array[BLEND_MODES.EXCLUSION] = 'source-over'
    array[BLEND_MODES.HUE] = 'source-over'
    array[BLEND_MODES.SATURATION] = 'source-over'
    array[BLEND_MODES.COLOR] = 'source-over'
    array[BLEND_MODES.LUMINOSITY] = 'source-over'
  }

  // NPM 变体（仅 WebGL 使用，canvas 下等同对应变体）
  array[BLEND_MODES.NORMAL_NPM] = array[BLEND_MODES.NORMAL]
  array[BLEND_MODES.ADD_NPM] = array[BLEND_MODES.ADD]
  array[BLEND_MODES.SCREEN_NPM] = array[BLEND_MODES.SCREEN]

  return array
}