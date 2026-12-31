/**
 * PIXI.interaction.interactiveTarget —— 交互属性混入源（对照 pixi.js 35829-35946 行）
 *
 * InteractionManager 加载时 delayMixin 到 DisplayObject.prototype，
 * 入口 performMixins() 后可用：interactive/interactiveChildren/hitArea/
 * buttonMode（cursor==='pointer' 的别名）/cursor/trackedPointers（惰性初始化）。
 */
import type { InteractionTrackingData as InteractionTrackingDataType } from './InteractionTrackingData'

/** 命中形状（Rectangle/Circle/Ellipse/Polygon/RoundedRectangle 均满足） */
export interface InteractiveHitArea {
  contains(x: number, y: number): boolean
  x?: number
  y?: number
  width?: number
  height?: number
}

/** 混入后的交互属性面（供交互管理器类型交叉使用） */
export interface InteractiveTarget {
  interactive: boolean
  interactiveChildren: boolean
  hitArea: InteractiveHitArea | null
  buttonMode: boolean
  cursor: string | null
  trackedPointers: Record<number | string, InteractionTrackingDataType>
  _trackedPointers: Record<number | string, InteractionTrackingDataType> | undefined
}

export const interactiveTarget: InteractiveTarget = {
  interactive: false,
  interactiveChildren: true,
  hitArea: null,

  get buttonMode(): boolean {
    return this.cursor === 'pointer'
  },
  set buttonMode(value: boolean) {
    if (value) {
      this.cursor = 'pointer'
    } else if (this.cursor === 'pointer') {
      this.cursor = null
    }
  },

  cursor: null,

  get trackedPointers(): Record<number | string, InteractionTrackingDataType> {
    if (this._trackedPointers === undefined) this._trackedPointers = {}

    return this._trackedPointers
  },

  _trackedPointers: undefined,
}