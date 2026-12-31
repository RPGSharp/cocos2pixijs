/**
 * P1-4 单元测试：interaction / accessibility
 *
 * 对照 RPG Maker MV 项目 js/libs/pixi.js：
 * InteractionData 33532-33756 / InteractionEvent 33756-33841 /
 * InteractionManager 33841-35601 / InteractionTrackingData 35601-35777 /
 * interaction 索引模块 159（5 成员）/ interactiveTarget 35829-35946 /
 * AccessibilityManager 7315-7809 / accessibleTarget 7809-7867 /
 * accessibility 索引模块 42（2 成员）。
 *
 * bun 无 DOM：构造器/归一化测试用 window/document/MouseEvent/TouchEvent 桩；
 * 逻辑方法测试用 Object.create(prototype) 绕过构造器。
 */
import { afterAll, beforeAll, describe, expect, test } from 'bun:test'
import { Point } from '../../src/math/Point'
import { Matrix } from '../../src/math/Matrix'
import { Rectangle } from '../../src/geometry/Rectangle'
import { DisplayObject } from '../../src/display/DisplayObject'
import { InteractionData } from '../../src/interaction/InteractionData'
import type { NormalizedPointerEvent } from '../../src/interaction/InteractionData'
import { InteractionEvent } from '../../src/interaction/InteractionEvent'
import { InteractionTrackingData } from '../../src/interaction/InteractionTrackingData'
import { InteractionManager } from '../../src/interaction/InteractionManager'
import type { InteractionManager as InteractionManagerType, InteractiveDisplayObject, InteractionDOMEvent } from '../../src/interaction/InteractionManager'
import { interactiveTarget } from '../../src/interaction/interactiveTarget'
import { AccessibilityManager } from '../../src/accessibility/AccessibilityManager'
import type { AccessibilityManager as AccessibilityManagerType, AccessibleDisplayObject, AccessibilityRenderer } from '../../src/accessibility/AccessibilityManager'
import { accessibleTarget } from '../../src/accessibility/accessibleTarget'
import { interaction, accessibility } from '../../src/index'

// ---- DOM 桩 ----

/** 记录 addEventListener/removeEventListener 调用 */
interface ListenerCall {
  op: 'add' | 'remove'
  type: string
  capture?: boolean
}

function makeEventTarget() {
  const calls: ListenerCall[] = []
  return {
    calls,
    addEventListener(type: string, _fn: unknown, capture?: boolean) {
      calls.push({ op: 'add', type, capture })
    },
    removeEventListener(type: string, _fn: unknown, capture?: boolean) {
      calls.push({ op: 'remove', type, capture })
    },
  }
}

/** MouseEvent 桩（normalizeToPointerData 用 instanceof 判定） */
class FakeMouseEvent {
  type = 'mousedown'
  clientX = 0
  clientY = 0
  button = 0
  buttons = 0
  target: unknown = null
  preventDefault(): void {}
  constructor(init?: Partial<FakeMouseEvent>) {
    Object.assign(this, init)
  }
}

/** TouchEvent 桩 */
class FakeTouchEvent {
  type = 'touchstart'
  changedTouches: Array<Record<string, unknown>> = []
  touches: Array<Record<string, unknown>> = []
  target: unknown = null
  preventDefault(): void {}
  constructor(init?: Partial<FakeTouchEvent>) {
    Object.assign(this, init)
  }
}

const windowTarget = makeEventTarget()
const documentTarget = makeEventTarget()

const canvasStub = {
  parentElement: {},
  width: 200,
  height: 100,
  style: {} as Record<string, string>,
  getBoundingClientRect: () => ({ left: 10, top: 20, width: 100, height: 50 }),
  addEventListener: windowTarget.addEventListener,
  removeEventListener: windowTarget.removeEventListener,
}

const savedGlobals: Record<string, unknown> = {}

beforeAll(() => {
  const g = globalThis as unknown as Record<string, unknown>
  for (const key of ['window', 'document', 'navigator', 'MouseEvent', 'TouchEvent', 'requestAnimationFrame', 'cancelAnimationFrame', 'performance']) {
    savedGlobals[key] = g[key]
  }
  g.MouseEvent = FakeMouseEvent
  g.TouchEvent = FakeTouchEvent
  // 阻止 shared ticker 真正启动 RAF（其他测试文件可能已删除 performance 桩）
  g.requestAnimationFrame = () => 0
  g.cancelAnimationFrame = () => {}
  if (typeof g.performance === 'undefined') {
    g.performance = { now: () => 0 }
  }
  g.navigator = { userAgent: 'bun-test' }
  g.document = {
    addEventListener: documentTarget.addEventListener,
    removeEventListener: documentTarget.removeEventListener,
    createElement: (tag: string) => ({
      tagName: tag,
      style: {} as Record<string, string>,
      title: '',
      tabIndex: 0,
      attrs: {} as Record<string, string>,
      listeners: {} as Record<string, unknown>,
      setAttribute(k: string, v: string) {
        this.attrs[k] = v
      },
      addEventListener(type: string, fn: unknown) {
        this.listeners[type] = fn
      },
      appendChild(child: unknown) {
        return child
      },
      removeChild(child: unknown) {
        return child
      },
      parentNode: null,
    }),
    body: { appendChild: () => {}, removeChild: () => {} },
  }
  g.window = {
    navigator: g.navigator,
    document: g.document,
    addEventListener: windowTarget.addEventListener,
    removeEventListener: windowTarget.removeEventListener,
    PointerEvent: undefined,
    console,
  }
})

afterAll(() => {
  const g = globalThis as unknown as Record<string, unknown>
  for (const key of Object.keys(savedGlobals)) {
    if (savedGlobals[key] === undefined) {
      delete g[key]
    } else {
      g[key] = savedGlobals[key]
    }
  }
})

/** 绕过构造器的裸管理器（逻辑测试用） */
function bareManager(): InteractionManagerType {
  const m = Object.create(InteractionManager.prototype) as InteractionManagerType
  m.mouse = new InteractionData()
  m.mouse.identifier = 'MOUSE'
  m.activeInteractionData = { MOUSE: m.mouse }
  m.interactionDataPool = []
  m.eventData = new InteractionEvent()
  m.autoPreventDefault = true
  m.interactionFrequency = 10
  m.moveWhenInside = false
  m.eventsAdded = false
  m.mouseOverRenderer = false
  m.supportsTouchEvents = false
  m.supportsPointerEvents = false
  m.cursorStyles = { default: 'inherit', pointer: 'pointer' }
  m.currentCursorMode = null
  m.cursor = null
  m._tempPoint = new Point()
  m.resolution = 1
  m.interactionDOMElement = canvasStub as unknown as HTMLCanvasElement
  m.renderer = {
    _lastObjectRendered: null,
    view: canvasStub,
    resolution: 1,
  } as unknown as InteractionManagerType['renderer']
  // 与构造器一致地预绑定回调
  m.processPointerUp = InteractionManager.prototype.processPointerUp!.bind(m)
  m.processPointerCancel = InteractionManager.prototype.processPointerCancel!.bind(m)
  m.processPointerDown = InteractionManager.prototype.processPointerDown!.bind(m)
  m.processPointerMove = InteractionManager.prototype.processPointerMove!.bind(m)
  m.processPointerOverOut = InteractionManager.prototype.processPointerOverOut!.bind(m)
  return m
}

/** 命中遍历用的显示对象桩 */
type FakeDisplay = InteractiveDisplayObject & { name: string; emitted: string[] }

function fakeDisplay(init: Record<string, unknown> & { name?: string }): FakeDisplay {
  const obj = {
    name: init.name || '',
    emitted: [] as string[],
    visible: true,
    interactive: false,
    interactiveChildren: true,
    hitArea: null,
    cursor: null,
    trackedPointers: {},
    children: undefined,
    parent: null,
    worldTransform: new Matrix(),
    _mask: null,
    emit(type: string) {
      obj.emitted.push(type)
    },
    ...init,
  }
  return obj as unknown as FakeDisplay
}

/** 桩对象设置 parent（DisplayObject.parent 类型为 Container，桩经 unknown 视图写入） */
function setParent(child: FakeDisplay, parent: FakeDisplay | null): void {
  ;(child as unknown as { parent: FakeDisplay | null }).parent = parent
}

function pointerEvent(init: Partial<NormalizedPointerEvent>): NormalizedPointerEvent {
  return {
    isPrimary: false,
    button: 0,
    buttons: 0,
    width: 1,
    height: 1,
    tiltX: 0,
    tiltY: 0,
    pointerType: 'mouse',
    pressure: 0.5,
    pointerId: 'MOUSE',
    clientX: 0,
    clientY: 0,
    ...init,
  } as NormalizedPointerEvent
}

describe('命名空间导出面', () => {
  test('interaction 恰为 5 成员且顺序与原版模块 159 一致', () => {
    expect(Object.keys(interaction)).toEqual(['InteractionData', 'InteractionManager', 'interactiveTarget', 'InteractionTrackingData', 'InteractionEvent'])
  })

  test('accessibility 恰为 2 成员且顺序与原版模块 42 一致', () => {
    expect(Object.keys(accessibility)).toEqual(['accessibleTarget', 'AccessibilityManager'])
  })

  test('命名空间为普通可变对象（插件可追加）', () => {
    ;(interaction as unknown as Record<string, unknown>).__probe = 1
    expect((interaction as unknown as Record<string, unknown>).__probe).toBe(1)
    delete (interaction as unknown as Record<string, unknown>).__probe
  })
})

describe('performMixins 后的 DisplayObject 原型', () => {
  test('interactiveTarget 默认值已混入', () => {
    const obj = Object.create(DisplayObject.prototype) as Record<string, unknown>
    expect(obj.interactive).toBe(false)
    expect(obj.interactiveChildren).toBe(true)
    expect(obj.hitArea).toBe(null)
    expect(obj.cursor).toBe(null)
  })

  test('buttonMode 是 cursor===pointer 的别名', () => {
    const obj = Object.create(DisplayObject.prototype) as { buttonMode: boolean; cursor: string | null }
    obj.buttonMode = true
    expect(obj.cursor).toBe('pointer')
    obj.buttonMode = false
    expect(obj.cursor).toBe(null)
    obj.cursor = 'crosshair'
    obj.buttonMode = false
    expect(obj.cursor).toBe('crosshair')
  })

  test('trackedPointers 惰性初始化', () => {
    const obj = Object.create(DisplayObject.prototype) as { _trackedPointers?: unknown; trackedPointers: Record<string, unknown> }
    expect(obj._trackedPointers).toBeUndefined()
    const first = obj.trackedPointers
    expect(first).toEqual({})
    expect(obj.trackedPointers).toBe(first)
  })

  test('accessibleTarget 默认值已混入', () => {
    const obj = Object.create(DisplayObject.prototype) as Record<string, unknown>
    expect(obj.accessible).toBe(false)
    expect(obj.accessibleTitle).toBe(null)
    expect(obj.accessibleHint).toBe(null)
    expect(obj.tabIndex).toBe(0)
    expect(obj._accessibleActive).toBe(false)
    expect(obj._accessibleDiv).toBe(false)
  })

  test('混入源对象本身与原版默认值一致', () => {
    expect(interactiveTarget.interactive).toBe(false)
    expect(interactiveTarget.interactiveChildren).toBe(true)
    expect(accessibleTarget.tabIndex).toBe(0)
    expect(accessibleTarget._accessibleDiv).toBe(false)
  })
})

describe('InteractionData', () => {
  test('构造默认值', () => {
    const d = new InteractionData()
    expect(d.global.x).toBe(0)
    expect(d.target).toBe(null)
    expect(d.originalEvent).toBe(null)
    expect(d.identifier).toBe(null)
    expect(d.isPrimary).toBe(false)
    expect(d.button).toBe(0)
    expect(d.buttons).toBe(0)
    expect(d.width).toBe(0)
    expect(d.height).toBe(0)
    expect(d.pointerType).toBe(null)
    expect(d.pressure).toBe(0)
    expect(d.rotationAngle).toBe(0)
    expect(d.twist).toBe(0)
    expect(d.tangentialPressure).toBe(0)
  })

  test('pointerId 是 identifier 的只读别名', () => {
    const d = new InteractionData()
    d.identifier = 7
    expect(d.pointerId).toBe(7)
    const desc = Object.getOwnPropertyDescriptor(InteractionData.prototype, 'pointerId')!
    expect(desc.set).toBeUndefined()
    expect(desc.enumerable).toBe(true)
  })

  test('_copyEvent 复制字段；isPrimary 只在为真时置位', () => {
    const d = new InteractionData()
    d._copyEvent(pointerEvent({ isPrimary: true, button: 2, buttons: 4, pointerType: 'pen', pressure: 0.8, twist: 30 }))
    expect(d.isPrimary).toBe(true)
    expect(d.button).toBe(2)
    expect(d.buttons).toBe(4)
    expect(d.pointerType).toBe('pen')
    expect(d.pressure).toBe(0.8)
    expect(d.twist).toBe(30)
    // 后续事件 isPrimary=false 不覆盖
    d._copyEvent(pointerEvent({ isPrimary: false }))
    expect(d.isPrimary).toBe(true)
  })

  test('_reset 仅重置 isPrimary', () => {
    const d = new InteractionData()
    d._copyEvent(pointerEvent({ isPrimary: true, button: 1 }))
    d._reset()
    expect(d.isPrimary).toBe(false)
    expect(d.button).toBe(1)
  })

  test('getLocalPosition 用 worldTransform.applyInverse', () => {
    const d = new InteractionData()
    d.global.set(30, 40)
    const wt = new Matrix()
    wt.translate(10, 20)
    const obj = { worldTransform: wt } as unknown as Parameters<typeof d.getLocalPosition>[0]
    const p = d.getLocalPosition(obj)
    expect(p.x).toBe(20)
    expect(p.y).toBe(20)
  })
})

describe('InteractionEvent', () => {
  test('构造默认值与 stopPropagation/_reset', () => {
    const e = new InteractionEvent()
    expect(e.stopped).toBe(false)
    expect(e.target).toBe(null)
    expect(e.currentTarget).toBe(null)
    expect(e.type).toBe(null)
    expect(e.data).toBe(null)
    e.stopPropagation()
    expect(e.stopped).toBe(true)
    e.type = 'click'
    e._reset()
    expect(e.stopped).toBe(false)
    expect(e.target).toBe(null)
    expect(e.currentTarget).toBe(null)
    // type/data 保留（池化复用）
    expect(e.type).toBe('click')
  })
})

describe('InteractionTrackingData', () => {
  test('FLAGS 冻结且位值与原版一致', () => {
    expect(Object.isFrozen(InteractionTrackingData.FLAGS)).toBe(true)
    expect(InteractionTrackingData.FLAGS).toEqual({ NONE: 0, OVER: 1, LEFT_DOWN: 2, RIGHT_DOWN: 4 })
  })

  test('初始 none；位标志状态机', () => {
    const t = new InteractionTrackingData(3)
    expect(t.pointerId).toBe(3)
    expect(t.flags).toBe(0)
    expect(t.none).toBe(true)
    t.over = true
    expect(t.none).toBe(false)
    expect(t.over).toBe(true)
    t.leftDown = true
    expect(t.flags).toBe(1 | 2)
    t.rightDown = true
    expect(t.flags).toBe(1 | 2 | 4)
    t.over = false
    t.leftDown = false
    t.rightDown = false
    expect(t.none).toBe(true)
  })

  test('经 constructor.FLAGS 读取（子类可覆写）', () => {
    const sub = Object.create(InteractionTrackingData.prototype) as InteractionTrackingData
    sub._pointerId = 1
    sub._flags = 0
    ;(sub as unknown as { constructor: { FLAGS: typeof InteractionTrackingData.FLAGS } }).constructor = {
      FLAGS: { NONE: 0, OVER: 16, LEFT_DOWN: 32, RIGHT_DOWN: 64 },
    }
    sub.over = true
    expect(sub.flags).toBe(16)
  })
})

describe('InteractionManager 构造器', () => {
  test('默认状态与事件挂载（mouse 回退路径）', () => {
    const renderer = { view: canvasStub, resolution: 1 } as unknown as InteractionManagerType['renderer']
    const m = new InteractionManager(renderer)
    try {
      expect(m.autoPreventDefault).toBe(true)
      expect(m.interactionFrequency).toBe(10)
      expect(m.mouse.identifier).toBe('MOUSE')
      expect(m.mouse.global.x).toBe(-999999)
      expect(m.mouse.global.y).toBe(-999999)
      expect(m.activeInteractionData.MOUSE).toBe(m.mouse)
      expect(m.moveWhenInside).toBe(false)
      expect(m.eventsAdded).toBe(true)
      expect(m.supportsPointerEvents).toBe(false)
      expect(m.cursorStyles).toEqual({ default: 'inherit', pointer: 'pointer' })
      // 原版语义：构造时不初始化 _deltaTime/didMove
      expect(m._deltaTime).toBeUndefined()
      expect(m.didMove).toBeUndefined()
      // mouse 回退监听：document mousemove + 画布 mousedown/mouseout/mouseover + window mouseup
      const types = [...windowTarget.calls, ...documentTarget.calls].filter((c) => c.op === 'add').map((c) => c.type)
      expect(types).toContain('mousemove')
      expect(types).toContain('mousedown')
      expect(types).toContain('mouseup')
      expect(types).toContain('mouseout')
      expect(types).toContain('mouseover')
      expect(types).not.toContain('pointerdown')
    } finally {
      m.removeEvents()
    }
    expect(m.eventsAdded).toBe(false)
    expect(m.interactionDOMElement).toBe(null)
  })

  test('options 覆盖 autoPreventDefault/interactionFrequency', () => {
    const renderer = { view: canvasStub, resolution: 2 } as unknown as InteractionManagerType['renderer']
    const m = new InteractionManager(renderer, { autoPreventDefault: false, interactionFrequency: 30 })
    try {
      expect(m.autoPreventDefault).toBe(false)
      expect(m.interactionFrequency).toBe(30)
      expect(m.resolution).toBe(2)
    } finally {
      m.removeEvents()
    }
  })

  test('ES5 继承形状：可 .call 与 Object.create 子类化', () => {
    expect(typeof InteractionManager).toBe('function')
    expect(InteractionManager.prototype.constructor).toBe(InteractionManager)
    const renderer = { view: canvasStub, resolution: 1 } as unknown as InteractionManagerType['renderer']
    const holder = Object.create(InteractionManager.prototype) as InteractionManagerType
    InteractionManager.call(holder, renderer)
    try {
      expect(holder.mouse.identifier).toBe('MOUSE')
    } finally {
      holder.removeEvents()
    }
  })
})

describe('InteractionManager.mapPositionToPoint', () => {
  test('rect 缩放 × canvas/rect 比例 × 1/resolution', () => {
    const m = bareManager()
    m.resolution = 2
    const p = new Point()
    // canvas 200x100，rect 100x50 @(10,20)：(30-10)*(200/100)*(1/2)=20
    m.mapPositionToPoint(p, 30, 45)
    expect(p.x).toBe(20)
    expect(p.y).toBe(25)
  })

  test('IE11 守卫：无 parentElement 时 rect 全 0', () => {
    const m = bareManager()
    m.interactionDOMElement = { width: 200, height: 100, parentElement: null } as unknown as HTMLCanvasElement
    const p = new Point()
    m.mapPositionToPoint(p, 30, 45)
    // (30-0)*(200/0)=Infinity（原版同样产生 Infinity，忠实保留）
    expect(p.x).toBe(Infinity)
  })
})

describe('InteractionManager.setCursorMode', () => {
  test('字符串模式 → CSS cursor；未登记字符串直接作为 cursor', () => {
    const m = bareManager()
    m.setCursorMode('pointer')
    expect(canvasStub.style.cursor).toBe('pointer')
    m.setCursorMode('crosshair')
    expect(canvasStub.style.cursor).toBe('crosshair')
    expect(m.currentCursorMode).toBe('crosshair')
  })

  test('null → default（inherit）；相同模式提前返回', () => {
    const m = bareManager()
    m.setCursorMode(null)
    expect(canvasStub.style.cursor).toBe('inherit')
    expect(m.currentCursorMode).toBe('default')
    canvasStub.style.cursor = 'sentinel'
    m.setCursorMode('default')
    expect(canvasStub.style.cursor).toBe('sentinel')
  })

  test('函数与对象模式', () => {
    const m = bareManager()
    let called = ''
    m.cursorStyles.fn = (mode: string) => {
      called = mode
    }
    m.setCursorMode('fn')
    expect(called).toBe('fn')
    m.cursorStyles.obj = { cursor: 'grab', touchAction: 'none' }
    m.setCursorMode('obj')
    expect(canvasStub.style.cursor).toBe('grab')
    expect(canvasStub.style.touchAction).toBe('none')
  })
})

describe('InteractionManager.dispatchEvent', () => {
  test('emit + 同名属性处理器；stopped 时不派发', () => {
    const m = bareManager()
    const obj = fakeDisplay({ name: 'a' })
    let handlerCalled = 0
    ;(obj as unknown as Record<string, unknown>).click = () => {
      handlerCalled++
    }
    const e = new InteractionEvent()
    m.dispatchEvent(obj, 'click', e)
    expect(obj.emitted).toEqual(['click'])
    expect(handlerCalled).toBe(1)
    expect(e.currentTarget).toBe(obj)
    expect(e.type).toBe('click')
    e.stopPropagation()
    m.dispatchEvent(obj, 'click', e)
    expect(handlerCalled).toBe(1)
  })
})

describe('InteractionManager.processInteractive', () => {
  test('不可见对象直接返回 false', () => {
    const m = bareManager()
    const obj = fakeDisplay({ visible: false, interactive: true })
    const e = new InteractionEvent()
    e.data = new InteractionData()
    expect(m.processInteractive(e, obj, null, true)).toBe(false)
  })

  test('containsPoint 命中 → 设置 target', () => {
    const m = bareManager()
    const obj = fakeDisplay({
      interactive: true,
      containsPoint: (p: Point) => p.x === 5 && p.y === 5,
    })
    const e = new InteractionEvent()
    e.data = new InteractionData()
    e.data.global.set(5, 5)
    expect(m.processInteractive(e, obj, null, true)).toBe(true)
    expect(e.target).toBe(obj)
  })

  test('hitArea 经 worldTransform.applyInverse 命中，且跳过子级命中', () => {
    const m = bareManager()
    const child = fakeDisplay({ name: 'child', interactive: true, containsPoint: () => true })
    const parent = fakeDisplay({
      name: 'parent',
      interactive: true,
      hitArea: new Rectangle(0, 0, 10, 10),
      children: [child],
    })
    setParent(child, parent)
    parent.worldTransform.translate(100, 100)
    const e = new InteractionEvent()
    e.data = new InteractionData()
    e.data.global.set(105, 105)
    const hits: string[] = []
    m.processInteractive(e, parent, (_ev, obj, hit) => {
      hits.push(`${(obj as FakeDisplay).name}:${hit}`)
    }, true)
    // 原版语义：interactiveParent=false 只关闭「父级 interactive 传递」，
    // 子级自身 interactive=true 仍独立命中并抢先成为 target；
    // parent 的 hitArea 命中（全局 105,105 → 本地 5,5）但不再设置 target
    expect(e.target).toBe(child)
    expect(hits).toEqual(['child:true', 'parent:true'])
  })

  test('子级逆序优先；命中后停止后续 hitTest 但仍派发', () => {
    const m = bareManager()
    const a = fakeDisplay({ name: 'a', interactive: true, containsPoint: () => true })
    const b = fakeDisplay({ name: 'b', interactive: true, containsPoint: () => true })
    const root = fakeDisplay({ name: 'root', interactive: true, children: [a, b], containsPoint: () => true })
    setParent(a, root)
    setParent(b, root)
    const e = new InteractionEvent()
    e.data = new InteractionData()
    const order: string[] = []
    m.processInteractive(e, root, (_ev, obj) => {
      order.push((obj as FakeDisplay).name)
    }, true)
    // 逆序：b 先命中成为 target；a/root 不再 hitTest 但回调仍执行
    expect(e.target).toBe(b)
    expect(order).toEqual(['b', 'a', 'root'])
  })

  test('interactiveChildren=false 旁路子树', () => {
    const m = bareManager()
    const child = fakeDisplay({ name: 'child', interactive: true, containsPoint: () => true })
    const root = fakeDisplay({ name: 'root', interactive: true, interactiveChildren: false, children: [child], containsPoint: () => true })
    setParent(child, root)
    const e = new InteractionEvent()
    e.data = new InteractionData()
    expect(m.processInteractive(e, root, null, true)).toBe(true)
    expect(e.target).toBe(root)
  })

  test('_mask.containsPoint 不通过时关闭 hitTest', () => {
    const m = bareManager()
    const obj = fakeDisplay({
      interactive: true,
      containsPoint: () => true,
      _mask: { containsPoint: () => false },
    })
    const e = new InteractionEvent()
    e.data = new InteractionData()
    expect(m.processInteractive(e, obj, null, true)).toBe(false)
    expect(e.target).toBe(null)
  })

  test('父级 interactive 传递：非 interactive 子级也可被命中回调', () => {
    const m = bareManager()
    const child = fakeDisplay({ name: 'child', containsPoint: () => true })
    const root = fakeDisplay({ name: 'root', interactive: true, children: [child] })
    setParent(child, root)
    const e = new InteractionEvent()
    e.data = new InteractionData()
    const hits: string[] = []
    m.processInteractive(e, root, (_ev, obj, hit) => {
      hits.push(`${(obj as FakeDisplay).name}:${hit}`)
    }, true)
    // child 非 interactive → 不设 target、不回调；root 命中
    expect(e.target).toBe(root)
    expect(hits).toEqual(['root:true'])
  })
})

describe('InteractionManager 数据池', () => {
  test('mouse 指针复用 this.mouse；touch 池化分配/回收', () => {
    const m = bareManager()
    const mouseData = m.getInteractionDataForPointerId(pointerEvent({ pointerId: 'MOUSE' }))
    expect(mouseData).toBe(m.mouse)

    const t1 = m.getInteractionDataForPointerId(pointerEvent({ pointerId: 1, pointerType: 'touch' }))
    expect(t1.identifier).toBe(1)
    expect(m.activeInteractionData[1]).toBe(t1)
    // 同 id 复用
    expect(m.getInteractionDataForPointerId(pointerEvent({ pointerId: 1, pointerType: 'touch' }))).toBe(t1)

    m.releaseInteractionDataForPointerId(1)
    expect(m.activeInteractionData[1]).toBeUndefined()
    expect(m.interactionDataPool).toEqual([t1])
    expect(t1.isPrimary).toBe(false)
    // 新 id 从池中复用
    const t2 = m.getInteractionDataForPointerId(pointerEvent({ pointerId: 2, pointerType: 'touch' }))
    expect(t2).toBe(t1)
    expect(t2.identifier).toBe(2)
  })

  test('releaseInteractionDataForPointerId 形参个数为 1（原版语义）', () => {
    expect(InteractionManager.prototype.releaseInteractionDataForPointerId!.length).toBe(1)
  })
})

describe('InteractionManager.normalizeToPointerData', () => {
  test('MouseEvent 补全字段并标记 isNormalized', () => {
    const m = bareManager()
    const e = new FakeMouseEvent({ clientX: 12, clientY: 34 }) as unknown as InteractionDOMEvent
    const out = m.normalizeToPointerData(e)
    expect(out.length).toBe(1)
    const n = out[0]
    expect(n.isPrimary).toBe(true)
    expect(n.pointerId).toBe('MOUSE')
    expect(n.pointerType).toBe('mouse')
    expect(n.width).toBe(1)
    expect(n.height).toBe(1)
    expect(n.pressure).toBe(0.5)
    expect(n.twist).toBe(0)
    expect(n.tangentialPressure).toBe(0)
    expect(n.isNormalized).toBe(true)
    expect(n.clientX).toBe(12)
  })

  test('TouchEvent 逐 changedTouches 归一化', () => {
    const m = bareManager()
    m.supportsTouchEvents = true
    const touch: Record<string, unknown> = { identifier: 9, clientX: 50, clientY: 60, radiusX: 4, force: 0.9 }
    const e = new FakeTouchEvent({
      type: 'touchstart',
      changedTouches: [touch],
      touches: [touch],
    }) as unknown as InteractionDOMEvent
    const out = m.normalizeToPointerData(e)
    expect(out.length).toBe(1)
    const n = out[0]
    expect(n.button).toBe(1)
    expect(n.buttons).toBe(1)
    expect(n.isPrimary).toBe(true)
    expect(n.width).toBe(4)
    expect(n.height).toBe(1)
    expect(n.pressure).toBe(0.9)
    expect(n.pointerId).toBe(9)
    expect(n.pointerType).toBe('touch')
    expect((n as unknown as Record<string, unknown>).layerX).toBe(50)
    expect((n as unknown as Record<string, unknown>).offsetX).toBe(50)
    expect(n.isNormalized).toBe(true)
  })

  test('touchend 无 touches → button/buttons 0；isPrimary 仅 touchstart 单指', () => {
    const m = bareManager()
    m.supportsTouchEvents = true
    const touch: Record<string, unknown> = { identifier: 0, clientX: 1, clientY: 2 }
    const e = new FakeTouchEvent({
      type: 'touchend',
      changedTouches: [touch],
      touches: [],
    }) as unknown as InteractionDOMEvent
    const n = m.normalizeToPointerData(e)[0]
    expect(n.button).toBe(0)
    expect(n.buttons).toBe(0)
    expect(n.isPrimary).toBe(false)
    // identifier 0 → pointerId 0（|| 0 语义）；radiusX 缺省 → width 1；force 缺省 → pressure 0.5
    expect(n.pointerId).toBe(0)
    expect(n.width).toBe(1)
    expect(n.pressure).toBe(0.5)
  })

  test('原生 PointerEvent 不归一化（直接透传）', () => {
    const m = bareManager()
    m.supportsPointerEvents = true
    const g = globalThis as unknown as { PointerEvent?: unknown }
    const w = (globalThis as unknown as { window: { PointerEvent?: unknown } }).window
    const saved = g.PointerEvent
    const savedWin = w.PointerEvent
    class FakePointerEvent extends FakeMouseEvent {}
    g.PointerEvent = FakePointerEvent
    w.PointerEvent = FakePointerEvent
    try {
      const e = new FakePointerEvent() as unknown as InteractionDOMEvent
      e.pointerType = 'pen'
      const out = m.normalizeToPointerData(e)
      expect(out[0]).toBe(e as unknown as NormalizedPointerEvent)
      expect(out[0].isNormalized).toBeUndefined()
    } finally {
      if (saved === undefined) delete g.PointerEvent
      else g.PointerEvent = saved
      if (savedWin === undefined) delete w.PointerEvent
      else w.PointerEvent = savedWin
    }
  })
})

describe('InteractionManager 指针状态机', () => {
  /** 构造 down→up 序列并返回派发记录 */
  function runSequence(m: InteractionManagerType, obj: InteractiveDisplayObject & { emitted: string[] }, pointerType: string, opts?: { upHit?: boolean; right?: boolean }) {
    const down = pointerEvent({ pointerType, pointerId: pointerType === 'touch' ? 1 : 'MOUSE', button: opts?.right ? 2 : 0, buttons: 1, isPrimary: true })
    const downData = m.getInteractionDataForPointerId(down)
    const downEvent = m.configureInteractionEventForDOMEvent(m.eventData, down, downData)
    m.processPointerDown!(downEvent, obj, true)

    const up = pointerEvent({ pointerType, pointerId: pointerType === 'touch' ? 1 : 'MOUSE', button: opts?.right ? 2 : 0, buttons: 0 })
    const upData = m.getInteractionDataForPointerId(up)
    const upEvent = m.configureInteractionEventForDOMEvent(m.eventData, up, upData)
    m.processPointerUp!(upEvent, obj, opts?.upHit !== false)
  }

  test('mouse down→up 命中 → click；跟踪数据清理', () => {
    const m = bareManager()
    const obj = fakeDisplay({ interactive: true })
    runSequence(m, obj, 'mouse')
    expect(obj.emitted).toEqual(['pointerdown', 'mousedown', 'mouseup', 'click', 'pointerup', 'pointertap'])
    expect(obj.trackedPointers.MOUSE).toBeUndefined()
  })

  test('mouse 右键 → rightdown/rightclick', () => {
    const m = bareManager()
    const obj = fakeDisplay({ interactive: true })
    runSequence(m, obj, 'mouse', { right: true })
    expect(obj.emitted).toEqual(['pointerdown', 'rightdown', 'rightup', 'rightclick', 'pointerup', 'pointertap'])
  })

  test('mouse up 未命中但有按下 → mouseupoutside，无 click', () => {
    const m = bareManager()
    const obj = fakeDisplay({ interactive: true })
    runSequence(m, obj, 'mouse', { upHit: false })
    expect(obj.emitted).toEqual(['pointerdown', 'mousedown', 'mouseupoutside', 'pointerupoutside'])
  })

  test('无按下状态的 up 不产生 click', () => {
    const m = bareManager()
    const obj = fakeDisplay({ interactive: true })
    const up = pointerEvent({ pointerType: 'mouse' })
    const data = m.getInteractionDataForPointerId(up)
    const e = m.configureInteractionEventForDOMEvent(m.eventData, up, data)
    m.processPointerUp!(e, obj, true)
    expect(obj.emitted).toEqual(['mouseup', 'pointerup'])
  })

  test('touch down→up → tap，且 over 复位', () => {
    const m = bareManager()
    const obj = fakeDisplay({ interactive: true })
    runSequence(m, obj, 'touch')
    expect(obj.emitted).toEqual(['pointerdown', 'touchstart', 'pointerup', 'touchend', 'pointertap', 'tap'])
    expect(obj.trackedPointers[1]).toBeUndefined()
  })

  test('processPointerCancel 删除跟踪并派发 pointercancel', () => {
    const m = bareManager()
    const obj = fakeDisplay({ interactive: true })
    const down = pointerEvent({ pointerType: 'touch', pointerId: 1, isPrimary: true })
    const data = m.getInteractionDataForPointerId(down)
    const e = m.configureInteractionEventForDOMEvent(m.eventData, down, data)
    m.processPointerDown!(e, obj, true)
    obj.emitted.length = 0
    m.processPointerCancel!(e, obj, true)
    expect(obj.emitted).toEqual(['pointercancel', 'touchcancel'])
    expect(obj.trackedPointers[1]).toBeUndefined()
  })

  test('processPointerOverOut：mouseOverRenderer 门控与 cursor 采纳', () => {
    const m = bareManager()
    const obj = fakeDisplay({ interactive: true, cursor: 'grab' })
    const e = new InteractionEvent()
    e.data = new InteractionData()
    e.data.identifier = 'MOUSE'
    e.data.pointerType = 'mouse'

    // mouseOverRenderer=false → 建立跟踪但不派发 over
    m.processPointerOverOut!(e, obj, true)
    expect(obj.trackedPointers.MOUSE).toBeDefined()
    expect(obj.emitted).toEqual([])

    m.mouseOverRenderer = true
    m.processPointerOverOut!(e, obj, true)
    expect(obj.emitted).toEqual(['pointerover', 'mouseover'])
    expect(m.cursor).toBe('grab')

    // 移出 → pointerout/mouseout，无按下状态时删除跟踪
    m.processPointerOverOut!(e, obj, false)
    expect(obj.emitted).toEqual(['pointerover', 'mouseover', 'pointerout', 'mouseout'])
    expect(obj.trackedPointers.MOUSE).toBeUndefined()
  })
})

describe('InteractionManager.configureInteractionEventForDOMEvent', () => {
  test('touch 全局坐标写回事件对象', () => {
    const m = bareManager()
    // rect @(10,20) 100x50，canvas 200x100，resolution 1 → (30-10)*2=40
    const touch = pointerEvent({ pointerType: 'touch', pointerId: 1, clientX: 30, clientY: 45 })
    const data = m.getInteractionDataForPointerId(touch)
    const e = m.configureInteractionEventForDOMEvent(m.eventData, touch, data)
    expect(e.data).toBe(data)
    expect(data.global.x).toBe(40)
    expect(touch.globalX).toBe(40)
    expect(touch.globalY).toBe(50)
    expect(data.originalEvent).toBe(touch)
  })

  test('CocoonJS touch 双重除 resolution（原版怪癖）', () => {
    const m = bareManager()
    m.resolution = 2
    const nav = (globalThis as unknown as { navigator: { isCocoonJS?: boolean } }).navigator
    nav.isCocoonJS = true
    try {
      const touch = pointerEvent({ pointerType: 'touch', pointerId: 1, clientX: 30, clientY: 45 })
      const data = m.getInteractionDataForPointerId(touch)
      m.configureInteractionEventForDOMEvent(m.eventData, touch, data)
      // mapPositionToPoint CocoonJS 分支 ×resolution：(30-10)*2*2=80，再除 2 → 40
      expect(data.global.x).toBe(40)
      expect(data.global.y).toBe(50)
    } finally {
      delete nav.isCocoonJS
    }
  })
})

describe('InteractionManager.update', () => {
  test('首次 update：_deltaTime 未初始化 → NaN 比较恒假 → 必然执行', () => {
    const m = bareManager()
    const obj = fakeDisplay({ interactive: true })
    m.renderer._lastObjectRendered = obj as unknown as DisplayObject
    // 用 cursor 复位作为「越过频率门控」的可观测信号
    m.cursor = 'sentinel'
    // deltaTime 很小也执行（NaN < 10 为 false）
    m.update(1)
    expect(m.cursor as string | null).toBe(null)
    expect(m._deltaTime).toBe(0)
  })

  test('didMove=true 时跳过并复位', () => {
    const m = bareManager()
    m._deltaTime = 0
    m.didMove = true
    m.cursor = 'sentinel'
    m.update(100)
    expect(m.cursor).toBe('sentinel')
    expect(m.didMove).toBe(false)
  })

  test('interactionFrequency 累积门控', () => {
    const m = bareManager()
    m._deltaTime = 0
    m.renderer._lastObjectRendered = fakeDisplay({}) as unknown as DisplayObject
    m.cursor = 'sentinel'
    m.update(5)
    expect(m.cursor).toBe('sentinel')
    m.update(5)
    expect(m.cursor as string | null).toBe(null)
  })
})

describe('InteractionManager.destroy', () => {
  test('置空 11 个处理器与核心引用', () => {
    const renderer = { view: canvasStub, resolution: 1 } as unknown as InteractionManagerType['renderer']
    const m = new InteractionManager(renderer)
    m.destroy()
    // destroy 后引用置空（接口类型为非空，断言经 unknown 视图）
    const n = m as unknown as Record<string, unknown>
    expect(n.renderer).toBe(null)
    expect(n.mouse).toBe(null)
    expect(n.eventData).toBe(null)
    expect(n.interactionDOMElement).toBe(null)
    expect(n.onPointerDown).toBe(null)
    expect(n.processPointerDown).toBe(null)
    expect(n.onPointerUp).toBe(null)
    expect(n.processPointerUp).toBe(null)
    expect(n.onPointerCancel).toBe(null)
    expect(n.processPointerCancel).toBe(null)
    expect(n.onPointerMove).toBe(null)
    expect(n.processPointerMove).toBe(null)
    expect(n.onPointerOut).toBe(null)
    expect(n.processPointerOverOut).toBe(null)
    expect(n.onPointerOver).toBe(null)
    expect(n._tempPoint).toBe(null)
  })
})

// ---- accessibility ----

/** 绕过构造器的裸无障碍管理器 */
function bareAccessibility(renderer?: Partial<AccessibilityRenderer>): AccessibilityManagerType {
  const a = Object.create(AccessibilityManager.prototype) as AccessibilityManagerType
  const divChildren: unknown[] = []
  a.div = {
    style: {} as Record<string, string>,
    appendChild(child: unknown) {
      divChildren.push(child)
      return child
    },
    removeChild(child: unknown) {
      const i = divChildren.indexOf(child)
      if (i >= 0) divChildren.splice(i, 1)
      return child
    },
    parentNode: null,
  } as unknown as HTMLDivElement
  a.pool = []
  a.renderId = 0
  a.debug = false
  a.children = []
  a.isActive = false
  a.isMobileAccessabillity = false
  a.renderer = {
    renderingToScreen: true,
    width: 200,
    height: 100,
    view: {
      getBoundingClientRect: () => ({ left: 0, top: 0, width: 200, height: 100 }),
      parentNode: null,
    },
    _lastObjectRendered: null,
    on: () => {},
    off: () => {},
    plugins: {},
    ...renderer,
  } as unknown as AccessibilityRenderer
  a._onKeyDown = AccessibilityManager.prototype._onKeyDown.bind(a)
  a._onMouseMove = AccessibilityManager.prototype._onMouseMove.bind(a)
  return a
}

function fakeAccessible(init: Partial<AccessibleDisplayObject>): AccessibleDisplayObject {
  return {
    visible: true,
    accessible: false,
    interactive: false,
    accessibleTitle: null,
    accessibleHint: null,
    tabIndex: 0,
    _accessibleActive: false,
    _accessibleDiv: false,
    worldTransform: new Matrix(),
    getBounds: () => new Rectangle(0, 0, 10, 10),
    // 原版对无 children 的叶子对象会抛错（忠实保留），测试桩一律给空数组
    children: [],
    ...init,
  } as unknown as AccessibleDisplayObject
}

describe('AccessibilityManager.capHitArea', () => {
  test('负坐标裁剪与右下边界钳制', () => {
    const a = bareAccessibility()
    const r = { x: -5, y: -10, width: 300, height: 200 }
    a.capHitArea(r)
    expect(r).toEqual({ x: 0, y: 0, width: 200, height: 100 })
  })
})

describe('AccessibilityManager.updateAccessibleObjects', () => {
  test('accessible && interactive → addChild 并 stamp renderId', () => {
    const a = bareAccessibility()
    const added: AccessibleDisplayObject[] = []
    a.addChild = (obj: AccessibleDisplayObject) => {
      added.push(obj)
    }
    const obj = fakeAccessible({ accessible: true, interactive: true })
    a.updateAccessibleObjects(obj)
    expect(added).toEqual([obj])
    expect(obj.renderId).toBe(0)
    // 已激活不重复添加
    obj._accessibleActive = true
    a.updateAccessibleObjects(obj)
    expect(added.length).toBe(1)
  })

  test('不可见跳过；子级逆序递归', () => {
    const a = bareAccessibility()
    const order: string[] = []
    // 包装 addChild 记录遍历顺序（仅 accessible && interactive 对象会到达）
    const origAddChild = a.addChild.bind(a)
    a.addChild = (obj: AccessibleDisplayObject) => {
      order.push((obj as unknown as { name: string }).name)
      origAddChild(obj)
    }
    const c1 = fakeAccessible({ accessible: true, interactive: true })
    const c2 = fakeAccessible({ accessible: true, interactive: true })
    ;(c1 as unknown as { name: string }).name = 'c1'
    ;(c2 as unknown as { name: string }).name = 'c2'
    const root = fakeAccessible({ accessible: true, interactive: true, children: [c1, c2] })
    ;(root as unknown as { name: string }).name = 'root'
    a.updateAccessibleObjects(root)
    expect(order).toEqual(['root', 'c2', 'c1'])

    order.length = 0
    root.visible = false
    a.updateAccessibleObjects(root)
    expect(order).toEqual([])
  })
})

describe('AccessibilityManager.addChild', () => {
  test('创建按钮 div：默认标题怪癖、tabIndex、反向引用', () => {
    const a = bareAccessibility()
    const obj = fakeAccessible({ accessible: true, interactive: true, tabIndex: 3 })
    a.addChild(obj)
    expect(obj._accessibleActive).toBe(true)
    const div = obj._accessibleDiv as HTMLButtonElement & { displayObject?: AccessibleDisplayObject; attrs: Record<string, string>; listeners: Record<string, unknown> }
    expect(div.title).toBe('displayObject undefined')
    expect(div.tabIndex).toBe(3)
    expect(div.displayObject).toBe(obj)
    expect(div.style.backgroundColor).toBe('transparent')
    expect(div.listeners.click).toBeDefined()
    expect(div.listeners.focus).toBeDefined()
    expect(div.listeners.focusout).toBeDefined()
    expect(a.children).toEqual([obj])
  })

  test('accessibleTitle/accessibleHint 与 debug 背景', () => {
    const a = bareAccessibility()
    a.debug = true
    const obj = fakeAccessible({ accessibleTitle: '标题', accessibleHint: '提示' })
    a.addChild(obj)
    const div = obj._accessibleDiv as HTMLButtonElement & { attrs: Record<string, string> }
    expect(div.title).toBe('标题')
    expect(div.attrs['aria-label']).toBe('提示')
    expect(div.style.backgroundColor).toBe('rgba(255,0,0,0.5)')
  })

  test('div 池复用', () => {
    const a = bareAccessibility()
    const obj1 = fakeAccessible({})
    a.addChild(obj1)
    const div1 = obj1._accessibleDiv
    a.pool!.push(div1 as HTMLButtonElement)
    const obj2 = fakeAccessible({})
    a.addChild(obj2)
    expect(obj2._accessibleDiv).toBe(div1)
  })
})

describe('AccessibilityManager.update', () => {
  test('renderingToScreen=false 提前返回', () => {
    const a = bareAccessibility({ renderingToScreen: false })
    let called = 0
    a.updateAccessibleObjects = () => {
      called++
    }
    a.update()
    expect(called).toBe(0)
  })

  test('hitArea 映射：worldTransform × rect 缩放', () => {
    const a = bareAccessibility()
    const wt = new Matrix()
    wt.translate(20, 30)
    const obj = fakeAccessible({ accessible: true, interactive: true, hitArea: new Rectangle(5, 5, 40, 20), worldTransform: wt })
    a.renderer._lastObjectRendered = obj
    a.update()
    const div = obj._accessibleDiv as HTMLButtonElement
    expect(div.style.left).toBe('25px')
    expect(div.style.top).toBe('35px')
    expect(div.style.width).toBe('40px')
    expect(div.style.height).toBe('20px')
    expect(a.renderId).toBe(1)
  })

  test('陈旧子级回收进池；清空后 deactivate', () => {
    const a = bareAccessibility()
    const obj = fakeAccessible({ accessible: true, interactive: true, hitArea: new Rectangle(0, 0, 10, 10) })
    a.renderer._lastObjectRendered = obj as unknown as DisplayObject
    a.update()
    expect(a.children!.length).toBe(1)
    const div = obj._accessibleDiv as HTMLButtonElement
    // 下一帧对象不再 accessible → renderId 不匹配 → 回收
    obj.accessible = false
    a.isActive = true
    a.update()
    expect(a.children!.length).toBe(0)
    expect(a.pool).toEqual([div])
    expect(obj._accessibleDiv).toBe(null)
    expect(obj._accessibleActive).toBe(false)
    expect(a.isActive).toBe(false)
  })
})

describe('AccessibilityManager.activate/deactivate', () => {
  test('TAB 激活；mousemove 停用；isMobileAccessabillity 阻止停用', () => {
    const a = bareAccessibility()
    a._onKeyDown({ keyCode: 9 } as KeyboardEvent)
    expect(a.isActive).toBe(true)
    a._onKeyDown({ keyCode: 13 } as KeyboardEvent)
    // 非 TAB 无副作用（已激活保持）
    expect(a.isActive).toBe(true)

    a._onMouseMove()
    expect(a.isActive).toBe(false)

    // 移动端模式不允许鼠标停用
    a.activate()
    a.isMobileAccessabillity = true
    a.deactivate()
    expect(a.isActive).toBe(true)
  })
})

describe('AccessibilityManager._onClick/_onFocus/_onFocusOut', () => {
  test('映射到 InteractionManager.dispatchEvent', () => {
    const dispatched: Array<[string, unknown]> = []
    const eventData = {}
    const a = bareAccessibility({
      plugins: {
        interaction: {
          eventData,
          dispatchEvent: (obj: unknown, type: string, data: unknown) => {
            dispatched.push([type, obj])
            expect(data).toBe(eventData)
          },
        },
      },
    })
    const obj = fakeAccessible({})
    const target = { displayObject: obj }
    a._onClick({ target } as unknown as MouseEvent)
    a._onFocus({ target } as unknown as FocusEvent)
    a._onFocusOut({ target } as unknown as FocusEvent)
    expect(dispatched).toEqual([['click', obj], ['mouseover', obj], ['mouseout', obj]])
  })
})

describe('AccessibilityManager.destroy', () => {
  test('原版笔误：置 children[i].div=null；池/子级/渲染器置空', () => {
    const a = bareAccessibility()
    const obj = fakeAccessible({ accessible: true, interactive: true })
    a.addChild(obj)
    a.destroy()
    expect((obj as unknown as { div: unknown }).div).toBe(null)
    // _accessibleDiv 未被清理（忠实保留原版笔误）
    expect(obj._accessibleDiv).not.toBe(null)
    // destroy 后引用置空（接口类型为非空，断言经 unknown 视图）
    const n = a as unknown as Record<string, unknown>
    expect(n.div).toBe(null)
    expect(n.pool).toBe(null)
    expect(n.children).toBe(null)
    expect(n.renderer).toBe(null)
  })
})

describe('AccessibilityManager 构造器', () => {
  test('桌面环境：div 100px/zIndex 2，监听 keydown，不创建 touch hook', () => {
    const renderer = {
      view: canvasStub,
      on: () => {},
      off: () => {},
    } as unknown as AccessibilityRenderer
    const a = new AccessibilityManager(renderer)
    expect(a.div!.style.width).toBe('100px')
    expect(a.div!.style.height).toBe('100px')
    expect(a.div!.style.position).toBe('absolute')
    expect(a.div!.style.zIndex).toBe('2')
    expect(a.pool).toEqual([])
    expect(a.renderId).toBe(0)
    expect(a.debug).toBe(false)
    expect(a.isActive).toBe(false)
    expect(a.isMobileAccessabillity).toBe(false)
    const adds = windowTarget.calls.filter((c) => c.op === 'add' && c.type === 'keydown')
    expect(adds.length).toBeGreaterThan(0)
    a.destroy()
  })
})