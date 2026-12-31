/**
 * cocos2pixi.js 入口
 *
 * 双全局：
 * - window.PIXI：tsdown IIFE 以 globalName='PIXI' 将本模块导出对象挂到全局，
 *   作为纯 PIXI v4 兼容命名空间（社区插件依赖的稳定语义面）；
 * - window.cocos2pixi：扩展命名空间，由本文件末尾以副作用显式赋值。
 *
 * 重要约定（插件兼容，详见 docs/architecture）：
 * 1. 不导出会被 MV/插件直接写入的「可变原始值」成员（如 dontSayHello）——
 *    让对方在命名空间对象上自行创建可写属性，避免打包器 live-binding/getter 问题；
 * 2. 对象值导出（settings/utils/glCore 等）的属性可变，可被安全写入；
 *    utils 以展开后的普通对象导出，允许插件追加成员；
 * 3. 所有基类采用 ES5 构造函数风格（function + prototype），
 *    以支持 MV 的 `.call(this)` 继承、`Object.create(prototype)` 子类化与原型方法捕获；
 * 4. API 层禁止 import cc；只有 src/backend/cocos2d/** 触碰 cc（后端可替换）。
 */
import { cocos2pixi } from './extensions'
import * as utilsModule from './utils'
import * as mixins from './utils/mixins'
import { InteractionData } from './interaction/InteractionData'
import { InteractionManager } from './interaction/InteractionManager'
import { interactiveTarget } from './interaction/interactiveTarget'
import { InteractionTrackingData } from './interaction/InteractionTrackingData'
import { InteractionEvent } from './interaction/InteractionEvent'
import { accessibleTarget } from './accessibility/accessibleTarget'
import { AccessibilityManager } from './accessibility/AccessibilityManager'

// ---- PIXI v4 命名空间（随里程碑逐步补齐） ----
export * from './const'
export { settings } from './settings'
export * from './math'
export * from './geometry'
export { Bounds } from './display/Bounds'
export { TransformBase } from './display/TransformBase'
export { Transform } from './display/Transform'
export { TransformStatic } from './display/TransformStatic'
export { DisplayObject } from './display/DisplayObject'
export { Container } from './display/Container'
export { Sprite } from './display/Sprite'
export { Graphics } from './display/Graphics'
export { GraphicsData } from './display/GraphicsData'
export * from './textures'
export * as ticker from './ticker'
export { glCore } from './glCore'
export { Shader } from './shader/Shader'
export { Quad } from './quad/Quad'
export { ObjectRenderer } from './renderers/webgl/ObjectRenderer'
export { WebGLManager } from './renderers/webgl/WebGLManager'
export { SystemRenderer } from './renderers/SystemRenderer'
export { WebGLRenderer } from './renderers/webgl/WebGLRenderer'
export { CanvasRenderer } from './renderers/canvas/CanvasRenderer'
export { CanvasSpriteRenderer } from './renderers/canvas/CanvasSpriteRenderer'
export { CanvasGraphicsRenderer } from './renderers/canvas/CanvasGraphicsRenderer'
export { CanvasMaskManager } from './renderers/canvas/CanvasMaskManager'
export { CanvasRenderTarget } from './renderers/canvas/CanvasRenderTarget'
export { autoDetectRenderer } from './renderers/autoDetectRenderer'
export { TilingSprite } from './extras/TilingSprite'
export { Text } from './text/Text'
export { TextStyle } from './text/TextStyle'
export { TextMetrics } from './text/TextMetrics'
export { Filter } from './filters/Filter'
export { VoidFilter } from './filters/VoidFilter'
export { ColorMatrixFilter } from './filters/ColorMatrixFilter'
export { SpriteMaskFilter } from './filters/SpriteMaskFilter'
export { SpriteRenderer } from './renderers/webgl/sprite/SpriteRenderer'
export { GraphicsRenderer } from './renderers/webgl/graphics/GraphicsRenderer'
export { TilingSpriteRenderer } from './renderers/webgl/tiling/TilingSpriteRenderer'
export { WebGLExtract } from './renderers/webgl/extract/WebGLExtract'

import { TilingSprite } from './extras/TilingSprite'
import { AnimatedSprite } from './extras/AnimatedSprite'
import { BitmapText } from './text/BitmapText'
import { FXAAFilter } from './filters/FXAAFilter'
import { NoiseFilter } from './filters/NoiseFilter'
import { DisplacementFilter } from './filters/DisplacementFilter'
import { BlurFilter } from './filters/BlurFilter'
import { BlurXFilter } from './filters/BlurXFilter'
import { BlurYFilter } from './filters/BlurYFilter'
import { ColorMatrixFilter } from './filters/ColorMatrixFilter'
import { VoidFilter } from './filters/VoidFilter'

/** extras 命名空间（普通可变对象，插件可追加） */
export const extras = { TilingSprite, AnimatedSprite, BitmapText }

/**
 * filters 命名空间（普通可变对象，插件可追加）
 * 与原版 v4.5.4 模块 152 完全一致的 8 个成员；
 * Filter/SpriteMaskFilter 属 core 顶层导出，不在本命名空间（原版语义）。
 * 注：AlphaFilter 为 v5 新增，v4.5.4 不存在。
 */
export const filters = { FXAAFilter, NoiseFilter, DisplacementFilter, BlurFilter, BlurXFilter, BlurYFilter, ColorMatrixFilter, VoidFilter }

/** 工具命名空间（普通可变对象，允许插件追加成员） */
export const utils = { ...utilsModule }

/**
 * interaction 命名空间（普通可变对象，插件可追加）
 * 与原版 v4.5.4 模块 159 完全一致的 5 个成员（顺序一致）。
 */
export const interaction = { InteractionData, InteractionManager, interactiveTarget, InteractionTrackingData, InteractionEvent }

/**
 * accessibility 命名空间（普通可变对象，插件可追加）
 * 与原版 v4.5.4 模块 42 完全一致的 2 个成员（顺序一致）。
 */
export const accessibility = { accessibleTarget, AccessibilityManager }

// 全部模块（含 interaction/accessibility 的 delayMixin 与插件注册）加载完毕后
// 执行延迟混入（原版主入口语义；deprecation 接入后仍保持在其之后调用）
mixins.performMixins()

// ---- 扩展全局（副作用赋值，非浏览器环境守卫） ----
if (typeof window !== 'undefined') {
  ;(window as unknown as { cocos2pixi: typeof cocos2pixi }).cocos2pixi = cocos2pixi
}