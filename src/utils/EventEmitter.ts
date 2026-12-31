/**
 * EventEmitter —— eventemitter3 的忠实移植（对照 pixi.js 2512-2823 行）
 *
 * MV/保留库依赖 on/once/emit/removeListener/off/addListener/removeAllListeners，
 * 以及 context 参数与 'added'/'removed'/'update'/'dispose'/'context' 等事件。
 * 必须为 ES5 构造函数风格（DisplayObject 以 EventEmitter.call(this) 继承）。
 */

const has = Object.prototype.hasOwnProperty
let prefix: string | false = '~'

/** 事件存储：无原型对象，避免原型链污染 */
function Events(this: Record<string, unknown>): void {
  // 空构造
}

if (Object.create) {
  Events.prototype = Object.create(null)

  // 旧浏览器 __proto__ 仍继承时禁用前缀
  if (!(new (Events as unknown as { new (): Record<string, unknown> })()).__proto__) {
    prefix = false
  }
}

/** 单个监听器 */
interface EE {
  fn: (...args: any[]) => void
  context: unknown
  once: boolean
}

function EE(
  this: EE,
  fn: (...args: any[]) => void,
  context: unknown,
  once?: boolean,
): void {
  this.fn = fn
  this.context = context
  this.once = once || false
}

type Listener = EE | EE[]

/** EventEmitter 实例形状 */
export interface EventEmitter {
  _events: Record<string, Listener>
  _eventsCount: number
  eventNames(): Array<string | symbol>
  listeners(event: string | symbol, exists?: boolean): Array<(...args: any[]) => void> | boolean
  emit(event: string | symbol, ...args: unknown[]): boolean
  on(event: string | symbol, fn: (...args: any[]) => void, context?: unknown): this
  once(event: string | symbol, fn: (...args: any[]) => void, context?: unknown): this
  removeListener(event: string | symbol, fn?: (...args: any[]) => void, context?: unknown, once?: boolean): this
  off(event: string | symbol, fn?: (...args: any[]) => void, context?: unknown, once?: boolean): this
  addListener(event: string | symbol, fn: (...args: any[]) => void, context?: unknown): this
  removeAllListeners(event?: string | symbol): this
  setMaxListeners(): this
}

export interface EventEmitterConstructor {
  new (): EventEmitter
  (): void
  prototype: EventEmitter
  prefixed: string | false
  EventEmitter: EventEmitterConstructor
}

export const EventEmitter = function (this: EventEmitter) {
  this._events = new (Events as unknown as { new (): Record<string, Listener> })()
  this._eventsCount = 0
} as EventEmitterConstructor

EventEmitter.prototype.eventNames = function (this: EventEmitter): Array<string | symbol> {
  const names: Array<string | symbol> = []
  let events: Record<string, Listener>
  let name: string

  if (this._eventsCount === 0) return names

  for (name in (events = this._events)) {
    if (has.call(events, name)) names.push(prefix ? name.slice(1) : name)
  }

  if (Object.getOwnPropertySymbols) {
    return names.concat(Object.getOwnPropertySymbols(events))
  }

  return names
}

EventEmitter.prototype.listeners = function (
  this: EventEmitter,
  event: string | symbol,
  exists?: boolean,
): Array<(...args: any[]) => void> | boolean {
  const evt = prefix ? prefix + String(event) : String(event)
  const available = this._events[evt]

  if (exists) return !!available
  if (!available) return []
  if ((available as EE).fn) return [(available as EE).fn]

  const list = available as EE[]

  return list.map((e) => e.fn)
}

EventEmitter.prototype.emit = function (this: EventEmitter, event: string | symbol, ...args: unknown[]): boolean {
  const evt = prefix ? prefix + String(event) : String(event)

  if (!this._events[evt]) return false

  const listeners = this._events[evt]
  const len = args.length + 1

  if ((listeners as EE).fn) {
    const single = listeners as EE

    if (single.once) this.removeListener(event, single.fn, undefined, true)

    single.fn.apply(single.context, args)
  } else {
    const list = listeners as EE[]
    const length = list.length

    for (let i = 0; i < length; i++) {
      if (list[i].once) this.removeListener(event, list[i].fn, undefined, true)

      list[i].fn.apply(list[i].context, args)
    }
  }

  return len > 0
}

EventEmitter.prototype.on = function (
  this: EventEmitter,
  event: string | symbol,
  fn: (...args: any[]) => void,
  context?: unknown,
): EventEmitter {
  const listener = new (EE as unknown as { new (fn: (...args: any[]) => void, context: unknown, once?: boolean): EE })(
    fn,
    context || this,
  )
  const evt = prefix ? prefix + String(event) : String(event)

  if (!this._events[evt]) {
    this._events[evt] = listener
    this._eventsCount++
  } else if (!(this._events[evt] as EE).fn) {
    ;(this._events[evt] as EE[]).push(listener)
  } else {
    this._events[evt] = [this._events[evt] as EE, listener]
  }

  return this
}

EventEmitter.prototype.once = function (
  this: EventEmitter,
  event: string | symbol,
  fn: (...args: any[]) => void,
  context?: unknown,
): EventEmitter {
  const listener = new (EE as unknown as { new (fn: (...args: any[]) => void, context: unknown, once?: boolean): EE })(
    fn,
    context || this,
    true,
  )
  const evt = prefix ? prefix + String(event) : String(event)

  if (!this._events[evt]) {
    this._events[evt] = listener
    this._eventsCount++
  } else if (!(this._events[evt] as EE).fn) {
    ;(this._events[evt] as EE[]).push(listener)
  } else {
    this._events[evt] = [this._events[evt] as EE, listener]
  }

  return this
}

EventEmitter.prototype.removeListener = function (
  this: EventEmitter,
  event: string | symbol,
  fn?: (...args: any[]) => void,
  context?: unknown,
  once?: boolean,
): EventEmitter {
  const evt = prefix ? prefix + String(event) : String(event)

  if (!this._events[evt]) return this
  if (!fn) {
    if (--this._eventsCount === 0) {
      this._events = new (Events as unknown as { new (): Record<string, Listener> })()
    } else {
      delete this._events[evt]
    }

    return this
  }

  const listeners = this._events[evt]

  if ((listeners as EE).fn) {
    const single = listeners as EE

    if (single.fn === fn && (!once || single.once) && (!context || single.context === context)) {
      if (--this._eventsCount === 0) {
        this._events = new (Events as unknown as { new (): Record<string, Listener> })()
      } else {
        delete this._events[evt]
      }
    }
  } else {
    const list = listeners as EE[]
    const events: EE[] = []

    for (let i = 0; i < list.length; i++) {
      if (list[i].fn !== fn || (once && !list[i].once) || (context && list[i].context !== context)) {
        events.push(list[i])
      }
    }

    if (events.length) {
      this._events[evt] = events.length === 1 ? events[0] : events
    } else if (--this._eventsCount === 0) {
      this._events = new (Events as unknown as { new (): Record<string, Listener> })()
    } else {
      delete this._events[evt]
    }
  }

  return this
}

EventEmitter.prototype.removeAllListeners = function (this: EventEmitter, event?: string | symbol): EventEmitter {
  if (event) {
    const evt = prefix ? prefix + String(event) : String(event)

    if (this._events[evt]) {
      if (--this._eventsCount === 0) {
        this._events = new (Events as unknown as { new (): Record<string, Listener> })()
      } else {
        delete this._events[evt]
      }
    }
  } else {
    this._events = new (Events as unknown as { new (): Record<string, Listener> })()
    this._eventsCount = 0
  }

  return this
}

// 别名（与原版一致）
EventEmitter.prototype.off = EventEmitter.prototype.removeListener
EventEmitter.prototype.addListener = EventEmitter.prototype.on

EventEmitter.prototype.setMaxListeners = function (this: EventEmitter): EventEmitter {
  return this
}

EventEmitter.prefixed = prefix
EventEmitter.EventEmitter = EventEmitter