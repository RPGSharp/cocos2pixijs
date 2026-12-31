/**
 * PIXI.interaction.InteractionEvent —— 模拟 DOM 事件的交互事件（对照 pixi.js 33756-33841 行）
 *
 * stopped/target/currentTarget/type/data；stopPropagation 置 stopped；
 * _reset 重置 stopped/currentTarget/target（池化复用，type/data 保留）。
 */
import type { DisplayObject as DisplayObjectType } from '../display/DisplayObject'
import type { InteractionData as InteractionDataType } from './InteractionData'

export interface InteractionEvent {
  stopped: boolean
  target: DisplayObjectType | null
  currentTarget: DisplayObjectType | null
  type: string | null
  data: InteractionDataType | null
  stopPropagation(): void
  _reset(): void
}

export interface InteractionEventConstructor {
  new (): InteractionEvent
  (): void
  prototype: InteractionEvent
}

export const InteractionEvent = function (this: InteractionEvent) {
  this.stopped = false
  this.target = null
  this.currentTarget = null
  this.type = null
  this.data = null
} as InteractionEventConstructor

InteractionEvent.prototype.stopPropagation = function (this: InteractionEvent): void {
  this.stopped = true
}

InteractionEvent.prototype._reset = function (this: InteractionEvent): void {
  this.stopped = false
  this.currentTarget = null
  this.target = null
}