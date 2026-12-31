/**
 * PIXI.interaction.InteractionTrackingData —— 指针跟踪状态（对照 pixi.js 35601-35777 行）
 *
 * 位标志状态机：NONE/OVER/LEFT_DOWN/RIGHT_DOWN（Object.freeze 冻结）；
 * none/over/rightDown/leftDown 访问器经 constructor.FLAGS 读取（子类可覆写）。
 */

export interface InteractionTrackingDataFlags {
  NONE: number
  OVER: number
  LEFT_DOWN: number
  RIGHT_DOWN: number
}

export interface InteractionTrackingData {
  _pointerId: number | string
  _flags: number
  readonly pointerId: number | string
  flags: number
  readonly none: boolean
  over: boolean
  rightDown: boolean
  leftDown: boolean
  _doSet(flag: number, yn: boolean): void
}

export interface InteractionTrackingDataConstructor {
  new (pointerId: number | string): InteractionTrackingData
  (pointerId: number | string): void
  prototype: InteractionTrackingData
  FLAGS: InteractionTrackingDataFlags
}

export const InteractionTrackingData = function (this: InteractionTrackingData, pointerId: number | string) {
  this._pointerId = pointerId
  this._flags = InteractionTrackingData.FLAGS.NONE
} as InteractionTrackingDataConstructor

InteractionTrackingData.prototype._doSet = function (this: InteractionTrackingData, flag: number, yn: boolean): void {
  if (yn) {
    this._flags = this._flags | flag
  } else {
    this._flags = this._flags & ~flag
  }
}

Object.defineProperty(InteractionTrackingData.prototype, 'pointerId', {
  enumerable: true,
  configurable: true,
  get(this: InteractionTrackingData): number | string {
    return this._pointerId
  },
})

Object.defineProperty(InteractionTrackingData.prototype, 'flags', {
  enumerable: true,
  configurable: true,
  get(this: InteractionTrackingData): number {
    return this._flags
  },
  set(this: InteractionTrackingData, flags: number) {
    this._flags = flags
  },
})

Object.defineProperty(InteractionTrackingData.prototype, 'none', {
  enumerable: true,
  configurable: true,
  get(this: InteractionTrackingData): boolean {
    return this._flags === (this.constructor as InteractionTrackingDataConstructor).FLAGS.NONE
  },
})

Object.defineProperty(InteractionTrackingData.prototype, 'over', {
  enumerable: true,
  configurable: true,
  get(this: InteractionTrackingData): boolean {
    return (this._flags & (this.constructor as InteractionTrackingDataConstructor).FLAGS.OVER) !== 0
  },
  set(this: InteractionTrackingData, yn: boolean) {
    this._doSet((this.constructor as InteractionTrackingDataConstructor).FLAGS.OVER, yn)
  },
})

Object.defineProperty(InteractionTrackingData.prototype, 'rightDown', {
  enumerable: true,
  configurable: true,
  get(this: InteractionTrackingData): boolean {
    return (this._flags & (this.constructor as InteractionTrackingDataConstructor).FLAGS.RIGHT_DOWN) !== 0
  },
  set(this: InteractionTrackingData, yn: boolean) {
    this._doSet((this.constructor as InteractionTrackingDataConstructor).FLAGS.RIGHT_DOWN, yn)
  },
})

Object.defineProperty(InteractionTrackingData.prototype, 'leftDown', {
  enumerable: true,
  configurable: true,
  get(this: InteractionTrackingData): boolean {
    return (this._flags & (this.constructor as InteractionTrackingDataConstructor).FLAGS.LEFT_DOWN) !== 0
  },
  set(this: InteractionTrackingData, yn: boolean) {
    this._doSet((this.constructor as InteractionTrackingDataConstructor).FLAGS.LEFT_DOWN, yn)
  },
})

InteractionTrackingData.FLAGS = Object.freeze({
  NONE: 0,
  OVER: 1 << 0,
  LEFT_DOWN: 1 << 1,
  RIGHT_DOWN: 1 << 2,
})