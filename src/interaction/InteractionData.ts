/**
 * PIXI.interaction.InteractionData —— 交互事件数据（对照 pixi.js 33532-33756 行）
 *
 * 保存全局坐标 global、目标 target、原始 DOM 事件 originalEvent 与
 * 指针归一化字段（button/buttons/width/height/tilt/pressure 等）。
 * pointerId 为 identifier 的只读别名；_copyEvent 只在 isPrimary 为真时置位
 * （touchstart/pointerdown 之后不被后续事件覆盖）；_reset 仅重置 isPrimary（池化）。
 */
import { Point } from '../math/Point'
import type { Point as PointType } from '../math/Point'
import type { DisplayObject as DisplayObjectType } from '../display/DisplayObject'

/** 归一化指针事件的最小形状（Touch/Mouse/PointerEvent 归一化后共有字段） */
export interface NormalizedPointerEvent {
  isPrimary?: boolean
  button: number
  buttons: number
  width: number
  height: number
  tiltX: number
  tiltY: number
  pointerType: string
  pressure: number
  rotationAngle?: number
  twist?: number
  tangentialPressure?: number
  pointerId: number | string
  clientX: number
  clientY: number
  isNormalized?: boolean
  globalX?: number
  globalY?: number
  [key: string]: unknown
}

export interface InteractionData {
  global: PointType
  target: DisplayObjectType | null
  originalEvent: unknown
  identifier: number | string | null
  isPrimary: boolean
  button: number
  buttons: number
  width: number
  height: number
  tiltX: number
  tiltY: number
  pointerType: string | null
  pressure: number
  rotationAngle: number
  twist: number
  tangentialPressure: number
  readonly pointerId: number | string | null
  getLocalPosition(displayObject: DisplayObjectType, point?: PointType, globalPos?: PointType): PointType
  _copyEvent(event: NormalizedPointerEvent): void
  _reset(): void
}

export interface InteractionDataConstructor {
  new (): InteractionData
  (): void
  prototype: InteractionData
}

export const InteractionData = function (this: InteractionData) {
  this.global = new Point()
  this.target = null
  this.originalEvent = null
  this.identifier = null
  this.isPrimary = false
  this.button = 0
  this.buttons = 0
  this.width = 0
  this.height = 0
  this.tiltX = 0
  this.tiltY = 0
  this.pointerType = null
  this.pressure = 0
  this.rotationAngle = 0
  this.twist = 0
  this.tangentialPressure = 0
} as InteractionDataConstructor

InteractionData.prototype.getLocalPosition = function (this: InteractionData, displayObject: DisplayObjectType, point?: PointType, globalPos?: PointType): PointType {
  return displayObject.worldTransform.applyInverse(globalPos || this.global, point)
}

InteractionData.prototype._copyEvent = function (this: InteractionData, event: NormalizedPointerEvent): void {
  // isPrimary 只应在 touchstart/pointerdown 时变化，后续事件的 shim 值不可靠，不覆盖
  if (event.isPrimary) {
    this.isPrimary = true
  }

  this.button = event.button
  this.buttons = event.buttons
  this.width = event.width
  this.height = event.height
  this.tiltX = event.tiltX
  this.tiltY = event.tiltY
  this.pointerType = event.pointerType
  this.pressure = event.pressure
  this.rotationAngle = event.rotationAngle as number
  this.twist = event.twist || 0
  this.tangentialPressure = event.tangentialPressure || 0
}

InteractionData.prototype._reset = function (this: InteractionData): void {
  // isPrimary 是唯一需要重置的属性——其余保证会被覆盖
  this.isPrimary = false
}

Object.defineProperty(InteractionData.prototype, 'pointerId', {
  enumerable: true,
  configurable: true,
  get(this: InteractionData): number | string | null {
    return this.identifier
  },
})