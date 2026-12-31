/**
 * PIXI.ticker 命名空间（对照 pixi.js 27227-27305 行）
 *
 * shared：AnimatedSprite / InteractionManager 等内部系统共用的 ticker，
 * autoStart=true，且 destroy 被替换为空操作以防误销毁。
 */
import { Ticker } from './Ticker'
import type { Ticker as TickerType } from './Ticker'

export { Ticker } from './Ticker'
export type { Ticker as TickerType, TickerConstructor } from './Ticker'

/** 共享 ticker（autoStart=true；destroy 为空操作保护内部系统） */
export const shared: TickerType = new Ticker()

shared.autoStart = true
shared.destroy = function (): void {
  // 保护共享 ticker 不被销毁：
  // AnimatedSprite、InteractionManager 等内部系统依赖它
}