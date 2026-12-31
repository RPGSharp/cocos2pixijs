/**
 * 全局类型声明：双全局 PIXI / cocos2pixi
 *
 * 供 TS 代码（测试、扩展、后端适配器）引用浏览器全局时使用。
 */
declare global {
  /** PIXI v4 兼容命名空间（IIFE bundle 赋值） */
  var PIXI: typeof import('./index')
  /** cocos2pixi 扩展命名空间（入口副作用赋值，普通可变对象） */
  var cocos2pixi: typeof import('./extensions').cocos2pixi
}

export {}