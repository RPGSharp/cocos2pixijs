/**
 * 移动设备推荐的最大纹理数（对照 pixi.js 27940-27948 行）
 */
import { isMobile } from './isMobile'

export function maxRecommendedTextures(max: number): number {
  if (isMobile.tablet || isMobile.phone) {
    return 4
  }

  return max
}