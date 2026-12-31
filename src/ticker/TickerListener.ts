/**
 * PIXI.ticker.TickerListener —— ticker 内部优先级链表节点（对照 pixi.js 27067-27225 行）
 *
 * 内部类（原版不导出到 PIXI 命名空间），负责按优先级排序与一次性触发。
 * 软销毁（hard=false）保留 next 引用以便遍历中安全移除；硬销毁断开 next。
 */

/** 监听回调：接收 deltaTime */
export type TickerListenerFn = (deltaTime: number) => void

export interface TickerListener {
  fn: TickerListenerFn | null
  context: unknown | null
  priority: number
  once: boolean
  next: TickerListener | null
  previous: TickerListener | null
  _destroyed: boolean

  match(fn: TickerListenerFn | null, context?: unknown): boolean
  emit(deltaTime: number): TickerListener | null
  connect(previous: TickerListener): void
  destroy(hard?: boolean): TickerListener | null
}

export interface TickerListenerConstructor {
  new (fn: TickerListenerFn | null, context?: unknown | null, priority?: number, once?: boolean): TickerListener
  (fn: TickerListenerFn | null, context?: unknown | null, priority?: number, once?: boolean): void
  prototype: TickerListener
}

export const TickerListener = function (
  this: TickerListener,
  fn: TickerListenerFn | null,
  context: unknown | null = null,
  priority = 0,
  once = false,
) {
  this.fn = fn
  this.context = context
  this.priority = priority
  this.once = once
  this.next = null
  this.previous = null
  this._destroyed = false
} as TickerListenerConstructor

TickerListener.prototype.match = function (this: TickerListener, fn: TickerListenerFn | null, context?: unknown): boolean {
  context = context || null

  return this.fn === fn && this.context === context
}

TickerListener.prototype.emit = function (this: TickerListener, deltaTime: number): TickerListener | null {
  if (this.fn) {
    if (this.context) {
      this.fn.call(this.context, deltaTime)
    } else {
      this.fn(deltaTime)
    }
  }

  const redirect = this.next

  if (this.once) {
    this.destroy(true)
  }

  // 软销毁后需断开 next 引用
  if (this._destroyed) {
    this.next = null
  }

  return redirect
}

TickerListener.prototype.connect = function (this: TickerListener, previous: TickerListener): void {
  this.previous = previous
  if (previous.next) {
    previous.next.previous = this
  }
  this.next = previous.next
  previous.next = this
}

TickerListener.prototype.destroy = function (this: TickerListener, hard = false): TickerListener | null {
  this._destroyed = true
  this.fn = null
  this.context = null

  // 断开连接，接好前后节点
  if (this.previous) {
    this.previous.next = this.next
  }

  if (this.next) {
    this.next.previous = this.previous
  }

  // 重定向到前一节点
  const redirect = this.previous

  // 移除引用
  this.next = hard ? null : redirect
  this.previous = null

  return redirect
}