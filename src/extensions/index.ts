/**
 * cocos2pixi 扩展命名空间
 *
 * 通过入口副作用赋值到 window.cocos2pixi，与兼容命名空间 window.PIXI 分离：
 * - PIXI：纯 PIXI v4 API，保证社区插件兼容，不混入任何扩展；
 * - cocos2pixi：本项目的扩展能力（帮助函数、版本/后端信息、调试助手等）。
 *
 * 注意：导出为「普通可变对象」（而非模块命名空间对象），
 * 以便使用方按需挂载自己的扩展；打包器生成的命名空间对象是 getter-only 且不可扩展的。
 */
import { Cocos2dBackend } from '../backend/cocos2d'
import type { RenderBackend } from '../backend/RenderBackend'
import { flipMatrixY, flipY, pixiToCcSpriteMatrix } from '../backend/cocos2d/transform'

/** 兼容层版本 */
export const version = '0.1.0'

/** 目标 PIXI 版本（语义基准） */
export const pixiVersion = '4.5.4'

/** 目标 RPG Maker MV 版本 */
export const mvVersion = '1.6.3'

/** 当前渲染后端信息 */
export const backend = {
  name: 'cocos2d',
  version: '3.14.0',
}

export { flipMatrixY, flipY, pixiToCcSpriteMatrix }

/**
 * 获取当前渲染后端实例（诊断/测试/高级集成用）
 */
export function getBackend(): RenderBackend {
  return Cocos2dBackend
}

/**
 * 扩展命名空间对象（普通可变对象，入口将其赋值到 window.cocos2pixi）
 */
export const cocos2pixi = {
  version,
  pixiVersion,
  mvVersion,
  backend,
  flipY,
  flipMatrixY,
  pixiToCcSpriteMatrix,
  getBackend,
}