/**
 * PIXI.ticker.Ticker —— 全局更新循环（对照 pixi.js 26611-27051 行）
 *
 * 关键语义：
 * - 监听器按优先级降序链表排序（高优先级先执行），同优先级后加入者靠后；
 * - update(currentTime)：currentTime <= lastTime 时 deltaTime/elapsedMS 归零且不触发；
 *   elapsedMS 记录真实间隔，deltaTime 受 _maxElapsedMS 封顶并按 speed 缩放；
 * - autoStart=true 时 add/addOnce 自动 start（仅 shared 默认开启）；
 * - _tick 内先 update 再视监听器副作用决定是否续请 rAF。
 */
import { UPDATE_PRIORITY } from '../const'
import { settings } from '../settings'
import { TickerListener } from './TickerListener'
import type { TickerListener as TickerListenerType, TickerListenerFn } from './TickerListener'

export interface Ticker {
  _head: TickerListenerType
  _requestId: number | null
  _maxElapsedMS: number
  autoStart: boolean
  deltaTime: number
  elapsedMS: number
  lastTime: number
  speed: number
  started: boolean
  _tick: (time: number) => void

  readonly FPS: number
  minFPS: number

  _requestIfNeeded(): void
  _cancelIfNeeded(): void
  _startIfPossible(): void
  add(fn: TickerListenerFn, context?: unknown, priority?: number): Ticker
  addOnce(fn: TickerListenerFn, context?: unknown, priority?: number): Ticker
  _addListener(listener: TickerListenerType): Ticker
  remove(fn: TickerListenerFn, context?: unknown): Ticker
  start(): void
  stop(): void
  destroy(): void
  update(currentTime?: number): void
}

export interface TickerConstructor {
  new (): Ticker
  (): void
  prototype: Ticker
}

export const Ticker = function (this: Ticker) {
  // 头节点：所有监听器挂在其后
  this._head = new TickerListener(null, null, Infinity)
  this._requestId = null
  this._maxElapsedMS = 100
  this.autoStart = false
  this.deltaTime = 1
  this.elapsedMS = 1 / settings.TARGET_FPMS
  this.lastTime = -1
  this.speed = 1
  this.started = false

  // 内部 tick：绑定实例（原版为性能用闭包而非 bind）
  this._tick = (time: number): void => {
    this._requestId = null

    if (this.started) {
      // 立即触发监听器
      this.update(time)
      // 监听器副作用可能已修改 ticker 状态
      if (this.started && this._requestId === null && this._head.next) {
        this._requestId = requestAnimationFrame(this._tick)
      }
    }
  }
} as TickerConstructor

Ticker.prototype._requestIfNeeded = function (this: Ticker): void {
  if (this._requestId === null && this._head.next) {
    // 保证回调拿到正确的 delta
    this.lastTime = performance.now()
    this._requestId = requestAnimationFrame(this._tick)
  }
}

Ticker.prototype._cancelIfNeeded = function (this: Ticker): void {
  if (this._requestId !== null) {
    cancelAnimationFrame(this._requestId)
    this._requestId = null
  }
}

Ticker.prototype._startIfPossible = function (this: Ticker): void {
  if (this.started) {
    this._requestIfNeeded()
  } else if (this.autoStart) {
    this.start()
  }
}

Ticker.prototype.add = function (this: Ticker, fn: TickerListenerFn, context?: unknown, priority: number = UPDATE_PRIORITY.NORMAL): Ticker {
  return this._addListener(new TickerListener(fn, context, priority))
}

Ticker.prototype.addOnce = function (this: Ticker, fn: TickerListenerFn, context?: unknown, priority: number = UPDATE_PRIORITY.NORMAL): Ticker {
  return this._addListener(new TickerListener(fn, context, priority, true))
}

Ticker.prototype._addListener = function (this: Ticker, listener: TickerListenerType): Ticker {
  // 从头节点开始按优先级插入
  let current = this._head.next
  let previous = this._head

  if (!current) {
    // 第一个监听器
    listener.connect(previous)
  } else {
    // 从高优先级向低优先级遍历
    while (current) {
      if (listener.priority > current.priority) {
        listener.connect(previous)
        break
      }
      previous = current
      current = current.next
    }

    // 尚未连接（优先级最低）→ 挂到尾部
    if (!listener.previous) {
      listener.connect(previous)
    }
  }

  this._startIfPossible()

  return this
}

Ticker.prototype.remove = function (this: Ticker, fn: TickerListenerFn, context?: unknown): Ticker {
  let listener = this._head.next

  while (listener) {
    // 命中即移除；不 break，同一函数可能被加入多次
    if (listener.match(fn, context)) {
      listener = listener.destroy()
    } else {
      listener = listener.next
    }
  }

  if (!this._head.next) {
    this._cancelIfNeeded()
  }

  return this
}

Ticker.prototype.start = function (this: Ticker): void {
  if (!this.started) {
    this.started = true
    this._requestIfNeeded()
  }
}

Ticker.prototype.stop = function (this: Ticker): void {
  if (this.started) {
    this.started = false
    this._cancelIfNeeded()
  }
}

Ticker.prototype.destroy = function (this: Ticker): void {
  this.stop()

  let listener = this._head.next

  while (listener) {
    listener = listener.destroy(true)
  }

  this._head.destroy()
  this._head = null as unknown as TickerListenerType
}

Ticker.prototype.update = function (this: Ticker, currentTime: number = performance.now()): void {
  let elapsedMS: number

  // 时间差为零或负时跳过大部分工作：
  // 负差可能来自 rAF 请求与 start() 的竞态（_requestIfNeeded 设置的 lastTime
  // 晚于已排队回调的时间戳），也可能是调用方传入了无效时间。
  if (currentTime > this.lastTime) {
    // 记录未封顶的真实间隔
    elapsedMS = this.elapsedMS = currentTime - this.lastTime

    // deltaTime 使用的毫秒数封顶
    if (elapsedMS > this._maxElapsedMS) {
      elapsedMS = this._maxElapsedMS
    }

    this.deltaTime = elapsedMS * settings.TARGET_FPMS * this.speed

    // 缓存本地引用：emit 过程中 ticker 可能被销毁
    const head = this._head
    let listener = head.next

    while (listener) {
      listener = listener.emit(this.deltaTime)
    }

    if (!head.next) {
      this._cancelIfNeeded()
    }
  } else {
    this.deltaTime = this.elapsedMS = 0
  }

  this.lastTime = currentTime
}

// ---- 访问器 ----

Object.defineProperty(Ticker.prototype, 'FPS', {
  enumerable: true,
  configurable: true,
  get(this: Ticker): number {
    return 1000 / this.elapsedMS
  },
})

Object.defineProperty(Ticker.prototype, 'minFPS', {
  enumerable: true,
  configurable: true,
  get(this: Ticker): number {
    return 1000 / this._maxElapsedMS
  },
  set(this: Ticker, fps: number) {
    // 钳制到 0 ~ TARGET_FPMS*1000
    const minFPMS = Math.min(Math.max(0, fps) / 1000, settings.TARGET_FPMS)

    this._maxElapsedMS = 1 / minFPMS
  },
})