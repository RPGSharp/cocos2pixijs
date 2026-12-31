/**
 * PIXI.accessibility.accessibleTarget —— 无障碍属性混入源（对照 pixi.js 7809-7867 行）
 *
 * AccessibilityManager 加载时 delayMixin 到 DisplayObject.prototype，
 * 入口 performMixins() 后可用：accessible/accessibleTitle/accessibleHint/
 * tabIndex/_accessibleActive/_accessibleDiv。
 */

/** 混入后的无障碍属性面 */
export interface AccessibleTarget {
  accessible: boolean
  accessibleTitle: string | null
  accessibleHint: string | null
  tabIndex: number
  _accessibleActive: boolean
  /** 初始 false；激活后为按钮 div；回收后为 null（原版语义） */
  _accessibleDiv: HTMLButtonElement | false | null
}

export const accessibleTarget: AccessibleTarget = {
  accessible: false,
  accessibleTitle: null,
  accessibleHint: null,
  tabIndex: 0,
  _accessibleActive: false,
  _accessibleDiv: false,
}