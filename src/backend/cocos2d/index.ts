/**
 * Cocos2dBackend —— RenderBackend 的首个实现（cocos2d.js）
 *
 * 唯一触碰 cc 的适配器；升级 cocos2d.js 时只需核对 cc-access.ts 依赖面
 * 与本目录实现，API 层零改动。
 */
import type { RenderBackend } from '../RenderBackend'
import { drawSpriteCanvas } from './draw-canvas'
import { compileProgram, createRenderTarget, refreshTexture, uploadTexture } from './gpu-resources'
import { attachCocos2dWebGL, initCocos2dCanvas } from './init'
import { syncCcStateCache } from './state-sync'

export const Cocos2dBackend: RenderBackend = {
  name: 'cocos2d',
  initCanvas: initCocos2dCanvas,
  attachWebGL: attachCocos2dWebGL,
  drawSprite: drawSpriteCanvas,
  compileProgram,
  uploadTexture,
  refreshTexture,
  createRenderTarget,
  syncStateCache: syncCcStateCache,
}

// 纯函数变换桥接（亦经 cocos2pixi 扩展命名空间暴露）
export { flipMatrixY, flipY, pixiToCcSpriteMatrix } from './transform'