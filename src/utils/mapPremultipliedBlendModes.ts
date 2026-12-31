/**
 * 预乘 alpha 混合模式映射（对照 pixi.js 27903-27926 行）
 *
 * 返回 [npm, pm]：
 * - npm（索引 0，源非预乘）：NORMAL→NORMAL_NPM 等；
 * - pm（索引 1，源预乘）：NORMAL_NPM→NORMAL 等。
 */
import { BLEND_MODES } from '../const'

export function mapPremultipliedBlendModes(): number[][] {
  const pm: number[] = []
  const npm: number[] = []

  for (let i = 0; i < 32; i++) {
    pm[i] = i
    npm[i] = i
  }

  pm[BLEND_MODES.NORMAL_NPM] = BLEND_MODES.NORMAL
  pm[BLEND_MODES.ADD_NPM] = BLEND_MODES.ADD
  pm[BLEND_MODES.SCREEN_NPM] = BLEND_MODES.SCREEN

  npm[BLEND_MODES.NORMAL] = BLEND_MODES.NORMAL_NPM
  npm[BLEND_MODES.ADD] = BLEND_MODES.ADD_NPM
  npm[BLEND_MODES.SCREEN] = BLEND_MODES.SCREEN_NPM

  return [npm, pm]
}