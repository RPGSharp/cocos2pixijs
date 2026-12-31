/**
 * compat-html.mjs 的类型声明（供 TS 浏览器测试导入）
 */

/** 归一化为原始 PIXI 加载形态（幂等） */
export function toOriginalHtml(html: string): string

/** 生成兼容层加载形态（幂等）：仅注释 pixi.js，其余脚本顺序不变 */
export function toCompatHtml(
  html: string,
  srcs?: { cocos2dSrc?: string; cocos2pixiSrc?: string },
): string

/** 提取 HTML 中全部脚本 src（按出现顺序） */
export function listScriptSrcs(html: string): string[]

/** 判断 HTML 是否已处于兼容层集成形态 */
export function isCompatIntegrated(html: string): boolean