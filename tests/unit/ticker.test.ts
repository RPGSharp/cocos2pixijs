/**
 * P1-2 单元测试：Ticker / TickerListener
 *
 * 无 DOM 环境（bun）：rAF/performance 以桩替换，验证优先级链表、
 * once、deltaTime 封顶/缩放、autoStart 与 shared 防销毁语义。
 */
import { afterEach, beforeEach, describe, expect, test } from 'bun:test'
import { Ticker } from '../../src/ticker/Ticker'
import { shared } from '../../src/ticker'
import { TickerListener } from '../../src/ticker/TickerListener'
import { UPDATE_PRIORITY } from '../../src/const'
import { settings } from '../../src/settings'

/** rAF 桩：记录回调与取消（手动触发时才出队，模拟浏览器帧回调） */
let rafQueue: Array<{ id: number; cb: (time: number) => void }> = []
let rafNextId = 1
let cancelled: number[] = []
let nowValue = 0

/** 触发队首帧回调（出队后调用，与浏览器一致） */
function fireFrame(time: number): void {
  const frame = rafQueue.shift()!

  frame.cb(time)
}

beforeEach(() => {
  rafQueue = []
  rafNextId = 1
  cancelled = []
  nowValue = 0
  ;(globalThis as Record<string, unknown>).requestAnimationFrame = (cb: (time: number) => void): number => {
    const id = rafNextId++

    rafQueue.push({ id, cb })

    return id
  }
  ;(globalThis as Record<string, unknown>).cancelAnimationFrame = (id: number): void => {
    cancelled.push(id)
    rafQueue = rafQueue.filter((r) => r.id !== id)
  }
  ;(globalThis as Record<string, unknown>).performance = { now: () => nowValue }
})

afterEach(() => {
  delete (globalThis as Record<string, unknown>).requestAnimationFrame
  delete (globalThis as Record<string, unknown>).cancelAnimationFrame
  delete (globalThis as Record<string, unknown>).performance
})

describe('Ticker 默认值', () => {
  test('初始字段与原版一致', () => {
    const t = new Ticker()

    expect(t.autoStart).toBe(false)
    expect(t.deltaTime).toBe(1)
    expect(t.elapsedMS).toBe(1 / settings.TARGET_FPMS)
    expect(t.lastTime).toBe(-1)
    expect(t.speed).toBe(1)
    expect(t.started).toBe(false)
    expect(t._requestId).toBeNull()
    expect(t._head.priority).toBe(Infinity)
    expect(t._head.next).toBeNull()
    expect(t.minFPS).toBe(10)
  })

  test('ES5 契约：可 .call 与 Object.create 子类化', () => {
    const host = Object.create(Ticker.prototype) as Ticker

    Ticker.call(host)
    expect(host.deltaTime).toBe(1)
    expect(host._head.next).toBeNull()

    function Sub(this: Ticker): void {
      Ticker.call(this)
    }
    Sub.prototype = Object.create(Ticker.prototype)
    const sub = new (Sub as unknown as { new (): Ticker })()

    expect(sub instanceof Ticker).toBe(true)
    expect(typeof sub.add).toBe('function')
  })
})

describe('Ticker.update 计时语义', () => {
  test('deltaTime = 间隔 × TARGET_FPMS × speed；elapsedMS 不缩放', () => {
    const t = new Ticker()

    t.update(1000)
    expect(t.elapsedMS).toBe(1001) // lastTime 初始 -1
    expect(t.deltaTime).toBeCloseTo(100 * settings.TARGET_FPMS, 10) // 封顶 100ms

    t.speed = 2
    t.update(1016.66)
    expect(t.elapsedMS).toBeCloseTo(16.66, 10)
    expect(t.deltaTime).toBeCloseTo(16.66 * settings.TARGET_FPMS * 2, 10)
    expect(t.FPS).toBeCloseTo(1000 / 16.66, 6)
  })

  test('currentTime <= lastTime：归零且不触发监听器', () => {
    const t = new Ticker()
    let calls = 0

    t.add(() => calls++)
    t.update(1000)
    expect(calls).toBe(1)
    t.update(1000) // 相等
    t.update(999) // 回退
    expect(calls).toBe(1)
    expect(t.deltaTime).toBe(0)
    expect(t.elapsedMS).toBe(0)
    expect(t.lastTime).toBe(999)
  })

  test('minFPS 钳制与封顶', () => {
    const t = new Ticker()

    t.minFPS = 30
    expect(t._maxElapsedMS).toBeCloseTo(1000 / 30, 10)
    t.minFPS = 1000 // 超过 TARGET_FPMS*1000=60 → 钳到 60
    expect(t.minFPS).toBeCloseTo(60, 10)
    t.minFPS = -5 // 钳到 0 → _maxElapsedMS=Infinity
    expect(t._maxElapsedMS).toBe(Infinity)
    t.minFPS = 10
    t.update(0)
    t.update(500) // 间隔 500ms 封顶到 100ms
    expect(t.elapsedMS).toBe(500)
    expect(t.deltaTime).toBeCloseTo(100 * settings.TARGET_FPMS, 10)
  })
})

describe('Ticker 优先级链表', () => {
  test('高优先级先执行；同优先级按加入顺序', () => {
    const t = new Ticker()
    const order: string[] = []

    t.add(() => order.push('normal1'), null, UPDATE_PRIORITY.NORMAL)
    t.add(() => order.push('high'), null, UPDATE_PRIORITY.HIGH)
    t.add(() => order.push('low'), null, UPDATE_PRIORITY.LOW)
    t.add(() => order.push('interaction'), null, UPDATE_PRIORITY.INTERACTION)
    t.add(() => order.push('normal2'), null, UPDATE_PRIORITY.NORMAL)
    t.add(() => order.push('utility'), null, UPDATE_PRIORITY.UTILITY)
    t.update(100)
    expect(order).toEqual(['interaction', 'high', 'normal1', 'normal2', 'low', 'utility'])
  })

  test('context 绑定与 remove 精确匹配', () => {
    const t = new Ticker()
    const ctxA = { n: 0 }
    const ctxB = { n: 0 }
    const fn = function (this: { n: number }): void {
      this.n++
    }

    t.add(fn, ctxA)
    t.add(fn, ctxB)
    t.update(100)
    expect(ctxA.n).toBe(1)
    expect(ctxB.n).toBe(1)
    t.remove(fn, ctxA)
    t.update(200)
    expect(ctxA.n).toBe(1)
    expect(ctxB.n).toBe(2)
    t.remove(fn, ctxB)
    expect(t._head.next).toBeNull()
  })

  test('remove 移除同一函数的全部注册', () => {
    const t = new Ticker()
    let calls = 0
    const fn = (): void => {
      calls++
    }

    t.add(fn)
    t.add(fn)
    t.update(100)
    expect(calls).toBe(2)
    t.remove(fn)
    t.update(200)
    expect(calls).toBe(2)
  })

  test('addOnce 只触发一次', () => {
    const t = new Ticker()
    let calls = 0

    t.addOnce(() => calls++)
    t.update(100)
    t.update(200)
    expect(calls).toBe(1)
    expect(t._head.next).toBeNull()
  })

  test('emit 中移除自身/后续监听器安全', () => {
    const t = new Ticker()
    const order: string[] = []
    const fnB = (): void => {
      order.push('b')
    }

    t.add(() => {
      order.push('a')
      t.remove(fnB)
    })
    t.add(fnB)
    t.add(() => order.push('c'))
    t.update(100)
    expect(order).toEqual(['a', 'c'])
  })

  test('add/addOnce 返回 this（链式）', () => {
    const t = new Ticker()

    expect(t.add(() => {})).toBe(t)
    expect(t.addOnce(() => {})).toBe(t)
    expect(t.remove(() => {})).toBe(t)
  })
})

describe('Ticker start/stop/autoStart 与 rAF', () => {
  test('start 请求 rAF；stop 取消；无监听器不请求', () => {
    const t = new Ticker()

    t.start()
    expect(t.started).toBe(true)
    expect(rafQueue.length).toBe(0) // 无监听器
    t.add(() => {})
    expect(rafQueue.length).toBe(1)
    expect(t._requestId).toBe(rafQueue[0].id)
    const id = rafQueue[0].id

    t.stop()
    expect(t.started).toBe(false)
    expect(cancelled).toContain(id)
    expect(t._requestId).toBeNull()
  })

  test('autoStart：add 自动启动', () => {
    const t = new Ticker()

    t.autoStart = true
    expect(t.started).toBe(false)
    t.add(() => {})
    expect(t.started).toBe(true)
    expect(rafQueue.length).toBe(1)
  })

  test('_tick：update 后续请 rAF；stop 后不再续请', () => {
    const t = new Ticker()
    let calls = 0

    t.add(() => calls++)
    t.start()
    nowValue = 10
    fireFrame(20)
    expect(calls).toBe(1)
    expect(rafQueue.length).toBe(1) // 续请
    t.stop() // 取消已排队的帧（与浏览器一致）
    expect(rafQueue.length).toBe(0)
    expect(calls).toBe(1)
  })

  test('监听器内 stop → 不续请 rAF', () => {
    const t = new Ticker()

    t.add(() => t.stop())
    t.start()
    fireFrame(20)
    expect(t.started).toBe(false)
    expect(rafQueue.length).toBe(0)
  })

  test('destroy 清空链表并停止', () => {
    const t = new Ticker()

    t.add(() => {})
    t.start()
    t.destroy()
    expect(t.started).toBe(false)
    expect(t._head).toBeNull()
  })
})

describe('ticker.shared', () => {
  test('autoStart=true 且 destroy 为空操作', () => {
    expect(shared.autoStart).toBe(true)
    const head = shared._head

    shared.destroy()
    expect(shared._head).toBe(head) // 未被销毁
    expect(shared.started).toBe(false)
  })

  test('add 自动启动、remove 后取消 rAF', () => {
    const fn = (): void => {}

    shared.add(fn)
    expect(shared.started).toBe(true)
    expect(shared._requestId).not.toBeNull()
    shared.remove(fn)
    expect(shared._head.next).toBeNull()
    expect(shared._requestId).toBeNull()
    shared.stop()
  })
})

describe('TickerListener', () => {
  test('match 默认 context=null', () => {
    const fn = (): void => {}
    const l = new TickerListener(fn)

    expect(l.match(fn)).toBe(true)
    expect(l.match(fn, null)).toBe(true)
    expect(l.match(fn, {})).toBe(false)
  })

  test('软销毁保留 next 重定向；硬销毁断开', () => {
    const a = new TickerListener(() => {})
    const b = new TickerListener(() => {})
    const head = new TickerListener(null, null, Infinity)

    a.connect(head)
    b.connect(a)
    const redirect = a.destroy()

    expect(redirect).toBe(head)
    expect(a.next).toBe(head) // 软销毁 next=previous
    expect(head.next).toBe(b)
    const redirect2 = b.destroy(true)

    expect(redirect2).toBe(head)
    expect(b.next).toBeNull()
    expect(head.next).toBeNull()
  })
})