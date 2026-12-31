/**
 * PIXI.interaction.InteractionManager —— 交互管理器（对照 pixi.js 33841-35601 行）
 *
 * 关键语义：
 * - 继承 EventEmitter；加载时 delayMixin(DisplayObject.prototype, interactiveTarget)，
 *   并向 WebGLRenderer/CanvasRenderer registerPlugin('interaction')（渲染器构造即实例化）；
 * - addEvents 挂 ticker.shared（UPDATE_PRIORITY.INTERACTION），pointer 优先、
 *   touch 始终直接监听（提供原始数据）；mouse 回退路径与原版一致；
 * - processInteractive 递归命中：子优先、hitArea 跳过子命中、interactiveChildren=false 旁路、
 *   命中后停止后续 hitTest 但仍遍历派发；
 * - trackedPointers 状态机驱动 click/tap/*upoutside；InteractionData 池化复用；
 * - _deltaTime/didMove 构造时不初始化（原版语义：首次 update 的 NaN 比较恒假 → 必然执行）；
 * - mapPositionToPoint 的 CocoonJS 分支与 touch 双重除 resolution 怪癖忠实保留。
 *
 * MV 耦合：MV 自有 TouchInput；原版 pixi.js 同样注册本插件，行为保持一致即可。
 */
import { EventEmitter } from '../utils/EventEmitter'
import type { EventEmitter as EventEmitterType } from '../utils/EventEmitter'
import * as mixins from '../utils/mixins'
import { Point } from '../math/Point'
import type { Point as PointType } from '../math/Point'
import { UPDATE_PRIORITY } from '../const'
import { shared } from '../ticker'
import { DisplayObject } from '../display/DisplayObject'
import type { DisplayObject as DisplayObjectType } from '../display/DisplayObject'
import type { SystemRenderer as SystemRendererType } from '../renderers/SystemRenderer'
import { WebGLRenderer } from '../renderers/webgl/WebGLRenderer'
import { CanvasRenderer } from '../renderers/canvas/CanvasRenderer'
import { InteractionData } from './InteractionData'
import type { InteractionData as InteractionDataType, NormalizedPointerEvent } from './InteractionData'
import { InteractionEvent } from './InteractionEvent'
import type { InteractionEvent as InteractionEventType } from './InteractionEvent'
import { InteractionTrackingData } from './InteractionTrackingData'
import { interactiveTarget } from './interactiveTarget'
import type { InteractiveTarget } from './interactiveTarget'

// 交互属性混入 DisplayObject 原型（deprecation 处理之后由入口 performMixins 执行）
mixins.delayMixin(DisplayObject.prototype, interactiveTarget)

const MOUSE_POINTER_ID = 'MOUSE'

/** 参与命中遍历的显示对象形状（混入 interactiveTarget 后） */
export type InteractiveDisplayObject = DisplayObjectType & InteractiveTarget & {
  children?: InteractiveDisplayObject[]
  containsPoint?: (point: PointType) => boolean
}

/** processInteractive 回调 */
export type InteractionProcessFn = (interactionEvent: InteractionEventType, displayObject: InteractiveDisplayObject, hit: boolean) => void

/** 原始 DOM 事件的最小形状（Pointer/Mouse/TouchEvent） */
export interface InteractionDOMEvent {
  pointerType?: string
  pointerId?: number | string
  button?: number
  buttons?: number
  clientX: number
  clientY: number
  target: EventTarget | null
  type: string
  preventDefault(): void
  isPrimary?: boolean
  width?: number
  height?: number
  tiltX?: number
  tiltY?: number
  pressure?: number
  changedTouches?: ArrayLike<Record<string, unknown>>
  touches?: ArrayLike<unknown>
  [key: string]: unknown
}

export interface InteractionManagerOptions {
  autoPreventDefault?: boolean
  interactionFrequency?: number
}

// hitTest() 内部复用的事件桩
const hitTestEvent: { target: InteractiveDisplayObject | null; data: { global: PointType | null } } = {
  target: null,
  data: {
    global: null,
  },
}

export interface InteractionManager extends EventEmitterType {
  renderer: SystemRendererType
  autoPreventDefault: boolean
  interactionFrequency: number
  mouse: InteractionDataType
  activeInteractionData: Record<number | string, InteractionDataType>
  interactionDataPool: InteractionDataType[]
  eventData: InteractionEventType
  interactionDOMElement: HTMLCanvasElement | null
  moveWhenInside: boolean
  eventsAdded: boolean
  mouseOverRenderer: boolean
  supportsTouchEvents: boolean
  supportsPointerEvents: boolean
  cursorStyles: Record<string, string | ((mode: string) => void) | Record<string, string>>
  currentCursorMode: string | null
  cursor: string | null
  _tempPoint: PointType
  resolution: number
  /** 原版构造时不初始化（首次 update 为 NaN 比较） */
  _deltaTime: number
  didMove: boolean
  onPointerUp: ((event: InteractionDOMEvent) => void) | null
  processPointerUp: InteractionProcessFn | null
  onPointerCancel: ((event: InteractionDOMEvent) => void) | null
  processPointerCancel: InteractionProcessFn | null
  onPointerDown: ((event: InteractionDOMEvent) => void) | null
  processPointerDown: InteractionProcessFn | null
  onPointerMove: ((event: InteractionDOMEvent) => void) | null
  processPointerMove: InteractionProcessFn | null
  onPointerOut: ((event: InteractionDOMEvent) => void) | null
  processPointerOverOut: InteractionProcessFn | null
  onPointerOver: ((event: InteractionDOMEvent) => void) | null
  hitTest(globalPoint: PointType, root?: InteractiveDisplayObject): InteractiveDisplayObject | null
  setTargetElement(element: HTMLCanvasElement, resolution?: number): void
  addEvents(): void
  removeEvents(): void
  update(deltaTime: number): void
  setCursorMode(mode: string | null): void
  dispatchEvent(displayObject: DisplayObjectType, eventString: string, eventData: InteractionEventType): void
  mapPositionToPoint(point: PointType, x: number, y: number): void
  processInteractive(interactionEvent: InteractionEventType, displayObject: InteractiveDisplayObject | null, func: InteractionProcessFn | null, hitTest?: boolean, interactive?: boolean): boolean
  onPointerComplete(originalEvent: InteractionDOMEvent, cancelled: boolean, func: InteractionProcessFn | null): void
  getInteractionDataForPointerId(event: NormalizedPointerEvent): InteractionDataType
  releaseInteractionDataForPointerId(pointerId: number | string, _interactionData?: InteractionDataType): void
  configureInteractionEventForDOMEvent(interactionEvent: InteractionEventType, pointerEvent: NormalizedPointerEvent, interactionData: InteractionDataType): InteractionEventType
  normalizeToPointerData(event: InteractionDOMEvent): NormalizedPointerEvent[]
  destroy(): void
}

export interface InteractionManagerConstructor {
  new (renderer: SystemRendererType, options?: InteractionManagerOptions): InteractionManager
  (renderer: SystemRendererType, options?: InteractionManagerOptions): void
  prototype: InteractionManager
}

export const InteractionManager = function (this: InteractionManager, renderer: SystemRendererType, options?: InteractionManagerOptions) {
  EventEmitter.call(this)

  options = options || {}

  this.renderer = renderer

  // pointer 事件不做 preventDefault（会阻断 mouse 回退事件）
  this.autoPreventDefault = options.autoPreventDefault !== undefined ? options.autoPreventDefault : true

  this.interactionFrequency = options.interactionFrequency || 10

  this.mouse = new InteractionData()
  this.mouse.identifier = MOUSE_POINTER_ID

  // 初始置于屏幕外，避免未移动鼠标就触发 mouseover
  this.mouse.global.set(-999999)

  this.activeInteractionData = {}
  this.activeInteractionData[MOUSE_POINTER_ID] = this.mouse

  this.interactionDataPool = []

  this.eventData = new InteractionEvent()

  this.interactionDOMElement = null

  // false 沿用 PixiJS 旧行为（便于拖拽）；true 更接近 DOM 语义
  this.moveWhenInside = false

  this.eventsAdded = false

  this.mouseOverRenderer = false

  this.supportsTouchEvents = 'ontouchstart' in window
  this.supportsPointerEvents = !!(window as unknown as { PointerEvent?: unknown }).PointerEvent

  // 预绑定，避免每次 addEventListener 都 bind
  this.onPointerUp = this.onPointerUp!.bind(this)
  this.processPointerUp = this.processPointerUp!.bind(this)

  this.onPointerCancel = this.onPointerCancel!.bind(this)
  this.processPointerCancel = this.processPointerCancel!.bind(this)

  this.onPointerDown = this.onPointerDown!.bind(this)
  this.processPointerDown = this.processPointerDown!.bind(this)

  this.onPointerMove = this.onPointerMove!.bind(this)
  this.processPointerMove = this.processPointerMove!.bind(this)

  this.onPointerOut = this.onPointerOut!.bind(this)
  this.processPointerOverOut = this.processPointerOverOut!.bind(this)

  this.onPointerOver = this.onPointerOver!.bind(this)

  // 字符串 → CSS cursor；函数 → 回调；对象 → CSS 字典
  this.cursorStyles = {
    default: 'inherit',
    pointer: 'pointer',
  }

  this.currentCursorMode = null

  this.cursor = null

  this._tempPoint = new Point()

  this.resolution = 1

  this.setTargetElement(this.renderer.view, this.renderer.resolution)
} as InteractionManagerConstructor

InteractionManager.prototype = Object.create(EventEmitter.prototype)
InteractionManager.prototype.constructor = InteractionManager

InteractionManager.prototype.hitTest = function (this: InteractionManager, globalPoint: PointType, root?: InteractiveDisplayObject): InteractiveDisplayObject | null {
  hitTestEvent.target = null
  hitTestEvent.data.global = globalPoint

  if (!root) {
    root = this.renderer._lastObjectRendered as InteractiveDisplayObject
  }

  this.processInteractive(hitTestEvent as unknown as InteractionEventType, root, null, true)

  return hitTestEvent.target
}

InteractionManager.prototype.setTargetElement = function (this: InteractionManager, element: HTMLCanvasElement, resolution = 1): void {
  this.removeEvents()

  this.interactionDOMElement = element

  this.resolution = resolution

  this.addEvents()
}

InteractionManager.prototype.addEvents = function (this: InteractionManager): void {
  if (!this.interactionDOMElement) {
    return
  }

  shared.add(this.update, this, UPDATE_PRIORITY.INTERACTION)

  const nav = window.navigator as unknown as { msPointerEnabled?: boolean }

  if (nav.msPointerEnabled) {
    ;(this.interactionDOMElement.style as unknown as Record<string, string>)['-ms-content-zooming'] = 'none'
    ;(this.interactionDOMElement.style as unknown as Record<string, string>)['-ms-touch-action'] = 'none'
  } else if (this.supportsPointerEvents) {
    this.interactionDOMElement.style.touchAction = 'none'
  }

  // 先挂 pointer 事件，保证归一化时与非归一化顺序一致（pointer 先、mouse/touch 后）
  if (this.supportsPointerEvents) {
    window.document.addEventListener('pointermove', this.onPointerMove as unknown as EventListener, true)
    this.interactionDOMElement.addEventListener('pointerdown', this.onPointerDown as unknown as EventListener, true)
    // pointerout 会在 pointerup/pointercancel 之外重复触发，这里只关心 pointerleave
    this.interactionDOMElement.addEventListener('pointerleave', this.onPointerOut as unknown as EventListener, true)
    this.interactionDOMElement.addEventListener('pointerover', this.onPointerOver as unknown as EventListener, true)
    window.addEventListener('pointercancel', this.onPointerCancel as unknown as EventListener, true)
    window.addEventListener('pointerup', this.onPointerUp as unknown as EventListener, true)
  } else {
    window.document.addEventListener('mousemove', this.onPointerMove as unknown as EventListener, true)
    this.interactionDOMElement.addEventListener('mousedown', this.onPointerDown as unknown as EventListener, true)
    this.interactionDOMElement.addEventListener('mouseout', this.onPointerOut as unknown as EventListener, true)
    this.interactionDOMElement.addEventListener('mouseover', this.onPointerOver as unknown as EventListener, true)
    window.addEventListener('mouseup', this.onPointerUp as unknown as EventListener, true)
  }

  // touch 始终直接监听，保留原始数据
  if (this.supportsTouchEvents) {
    this.interactionDOMElement.addEventListener('touchstart', this.onPointerDown as unknown as EventListener, true)
    this.interactionDOMElement.addEventListener('touchcancel', this.onPointerCancel as unknown as EventListener, true)
    this.interactionDOMElement.addEventListener('touchend', this.onPointerUp as unknown as EventListener, true)
    this.interactionDOMElement.addEventListener('touchmove', this.onPointerMove as unknown as EventListener, true)
  }

  this.eventsAdded = true
}

InteractionManager.prototype.removeEvents = function (this: InteractionManager): void {
  if (!this.interactionDOMElement) {
    return
  }

  shared.remove(this.update, this)

  const nav = window.navigator as unknown as { msPointerEnabled?: boolean }

  if (nav.msPointerEnabled) {
    ;(this.interactionDOMElement.style as unknown as Record<string, string>)['-ms-content-zooming'] = ''
    ;(this.interactionDOMElement.style as unknown as Record<string, string>)['-ms-touch-action'] = ''
  } else if (this.supportsPointerEvents) {
    this.interactionDOMElement.style.touchAction = ''
  }

  if (this.supportsPointerEvents) {
    window.document.removeEventListener('pointermove', this.onPointerMove as unknown as EventListener, true)
    this.interactionDOMElement.removeEventListener('pointerdown', this.onPointerDown as unknown as EventListener, true)
    this.interactionDOMElement.removeEventListener('pointerleave', this.onPointerOut as unknown as EventListener, true)
    this.interactionDOMElement.removeEventListener('pointerover', this.onPointerOver as unknown as EventListener, true)
    window.removeEventListener('pointercancel', this.onPointerCancel as unknown as EventListener, true)
    window.removeEventListener('pointerup', this.onPointerUp as unknown as EventListener, true)
  } else {
    window.document.removeEventListener('mousemove', this.onPointerMove as unknown as EventListener, true)
    this.interactionDOMElement.removeEventListener('mousedown', this.onPointerDown as unknown as EventListener, true)
    this.interactionDOMElement.removeEventListener('mouseout', this.onPointerOut as unknown as EventListener, true)
    this.interactionDOMElement.removeEventListener('mouseover', this.onPointerOver as unknown as EventListener, true)
    window.removeEventListener('mouseup', this.onPointerUp as unknown as EventListener, true)
  }

  if (this.supportsTouchEvents) {
    this.interactionDOMElement.removeEventListener('touchstart', this.onPointerDown as unknown as EventListener, true)
    this.interactionDOMElement.removeEventListener('touchcancel', this.onPointerCancel as unknown as EventListener, true)
    this.interactionDOMElement.removeEventListener('touchend', this.onPointerUp as unknown as EventListener, true)
    this.interactionDOMElement.removeEventListener('touchmove', this.onPointerMove as unknown as EventListener, true)
  }

  this.interactionDOMElement = null

  this.eventsAdded = false
}

InteractionManager.prototype.update = function (this: InteractionManager, deltaTime: number): void {
  this._deltaTime += deltaTime

  if (this._deltaTime < this.interactionFrequency) {
    return
  }

  this._deltaTime = 0

  if (!this.interactionDOMElement) {
    return
  }

  // 用户移动过鼠标时，mousemove 已做过检查
  if (this.didMove) {
    this.didMove = false

    return
  }

  this.cursor = null

  // 复位 stopPropagation 标志：显示对象可能在静止光标下移动，
  // 此时 mouseover/mousemove 需要重新派发
  for (const k in this.activeInteractionData) {
    if (Object.prototype.hasOwnProperty.call(this.activeInteractionData, k)) {
      const interactionData = this.activeInteractionData[k]

      if (interactionData.originalEvent && interactionData.pointerType !== 'touch') {
        const interactionEvent = this.configureInteractionEventForDOMEvent(this.eventData, interactionData.originalEvent as NormalizedPointerEvent, interactionData)

        this.processInteractive(interactionEvent, this.renderer._lastObjectRendered as InteractiveDisplayObject, this.processPointerOverOut, true)
      }
    }
  }

  this.setCursorMode(this.cursor)
}

InteractionManager.prototype.setCursorMode = function (this: InteractionManager, mode: string | null): void {
  mode = mode || 'default'

  // 模式未变则提前返回
  if (this.currentCursorMode === mode) {
    return
  }

  this.currentCursorMode = mode

  const style = this.cursorStyles[mode]

  if (style) {
    switch (typeof style) {
      case 'string':
        this.interactionDOMElement!.style.cursor = style
        break
      case 'function':
        style(mode)
        break
      case 'object':
        Object.assign(this.interactionDOMElement!.style, style)
        break
    }
  } else if (typeof mode === 'string' && !Object.prototype.hasOwnProperty.call(this.cursorStyles, mode)) {
    // 未登记的字符串模式直接作为 CSS cursor
    this.interactionDOMElement!.style.cursor = mode
  }
}

InteractionManager.prototype.dispatchEvent = function (this: InteractionManager, displayObject: DisplayObjectType, eventString: string, eventData: InteractionEventType): void {
  if (!eventData.stopped) {
    eventData.currentTarget = displayObject
    eventData.type = eventString

    displayObject.emit(eventString, eventData)

    const handler = (displayObject as unknown as Record<string, ((event: InteractionEventType) => void) | undefined>)[eventString]

    if (handler) {
      handler.call(displayObject, eventData)
    }
  }
}

InteractionManager.prototype.mapPositionToPoint = function (this: InteractionManager, point: PointType, x: number, y: number): void {
  let rect: { left: number; top: number; width: number; height: number }

  // IE 11 修复
  if (!this.interactionDOMElement!.parentElement) {
    rect = { left: 0, top: 0, width: 0, height: 0 }
  } else {
    rect = this.interactionDOMElement!.getBoundingClientRect()
  }

  const resolutionMultiplier = (navigator as unknown as { isCocoonJS?: boolean }).isCocoonJS ? this.resolution : 1.0 / this.resolution

  point.x = (x - rect.left) * (this.interactionDOMElement!.width / rect.width) * resolutionMultiplier
  point.y = (y - rect.top) * (this.interactionDOMElement!.height / rect.height) * resolutionMultiplier
}

InteractionManager.prototype.processInteractive = function (
  this: InteractionManager,
  interactionEvent: InteractionEventType,
  displayObject: InteractiveDisplayObject | null,
  func: InteractionProcessFn | null,
  hitTest?: boolean,
  interactive?: boolean,
): boolean {
  if (!displayObject || !displayObject.visible) {
    return false
  }

  const point = interactionEvent.data!.global

  // 命中规则：
  // 1: 自身 interactive；
  // 2: 父级 interactive 且尚无子级被命中。
  // 命中后继续遍历但不再 hitTest；子级已命中则父级不再直接 hitTest。
  interactive = displayObject.interactive || interactive

  let hit = false
  let interactiveParent = interactive

  // 有 hitArea 时不需要对子级做命中
  if (displayObject.hitArea) {
    interactiveParent = false
  }
  // 有遮罩时先测遮罩
  else if (hitTest && displayObject._mask) {
    if (!(displayObject._mask as unknown as { containsPoint(p: PointType): boolean }).containsPoint(point)) {
      hitTest = false
    }
  }

  // interactiveChildren=false 可完全旁路子树（场景级优化）
  if (displayObject.interactiveChildren && displayObject.children) {
    const children = displayObject.children

    for (let i = children.length - 1; i >= 0; i--) {
      const child = children[i]
      const childHit = this.processInteractive(interactionEvent, child, func, hitTest, interactiveParent)

      if (childHit) {
        // 遍历期间子级可能已被移除
        if (!child.parent) {
          continue
        }

        interactiveParent = false

        if (childHit) {
          if (interactionEvent.target) {
            hitTest = false
          }
          hit = true
        }
      }
    }
  }

  // 非 interactive 且无 interactive 父级时不做任何处理
  if (interactive) {
    if (hitTest && !interactionEvent.target) {
      if (displayObject.hitArea) {
        displayObject.worldTransform.applyInverse(point, this._tempPoint)
        if (displayObject.hitArea.contains(this._tempPoint.x, this._tempPoint.y)) {
          hit = true
        }
      } else if (displayObject.containsPoint) {
        if (displayObject.containsPoint(point)) {
          hit = true
        }
      }
    }

    if (displayObject.interactive) {
      if (hit && !interactionEvent.target) {
        interactionEvent.target = displayObject
      }

      if (func) {
        func(interactionEvent, displayObject, !!hit)
      }
    }
  }

  return hit
}

InteractionManager.prototype.onPointerDown = function (this: InteractionManager, originalEvent: InteractionDOMEvent): void {
  // 支持 touch 时，touch 只走 touch 事件，不走 pointer
  if (this.supportsTouchEvents && originalEvent.pointerType === 'touch') return

  const events = this.normalizeToPointerData(originalEvent)

  // 原生 pointer 事件无需 preventDefault；归一化事件在旧安卓浏览器有双触发问题
  if (this.autoPreventDefault && events[0].isNormalized) {
    originalEvent.preventDefault()
  }

  const eventLen = events.length

  for (let i = 0; i < eventLen; i++) {
    const event = events[i]
    const interactionData = this.getInteractionDataForPointerId(event)
    const interactionEvent = this.configureInteractionEventForDOMEvent(this.eventData, event, interactionData)

    interactionEvent.data!.originalEvent = originalEvent

    this.processInteractive(interactionEvent, this.renderer._lastObjectRendered as InteractiveDisplayObject, this.processPointerDown, true)

    this.emit('pointerdown', interactionEvent)
    if (event.pointerType === 'touch') {
      this.emit('touchstart', interactionEvent)
    }
    // pen 与 mouse 一样派发鼠标回退事件
    else if (event.pointerType === 'mouse' || event.pointerType === 'pen') {
      const isRightButton = event.button === 2

      this.emit(isRightButton ? 'rightdown' : 'mousedown', this.eventData)
    }
  }
}

InteractionManager.prototype.processPointerDown = function (this: InteractionManager, interactionEvent: InteractionEventType, displayObject: InteractiveDisplayObject, hit: boolean): void {
  const data = interactionEvent.data!
  const id = data.identifier!

  if (hit) {
    if (!displayObject.trackedPointers[id]) {
      displayObject.trackedPointers[id] = new InteractionTrackingData(id)
    }
    this.dispatchEvent(displayObject, 'pointerdown', interactionEvent)

    if (data.pointerType === 'touch') {
      this.dispatchEvent(displayObject, 'touchstart', interactionEvent)
    } else if (data.pointerType === 'mouse' || data.pointerType === 'pen') {
      const isRightButton = data.button === 2

      if (isRightButton) {
        displayObject.trackedPointers[id].rightDown = true
      } else {
        displayObject.trackedPointers[id].leftDown = true
      }

      this.dispatchEvent(displayObject, isRightButton ? 'rightdown' : 'mousedown', interactionEvent)
    }
  }
}

InteractionManager.prototype.onPointerComplete = function (this: InteractionManager, originalEvent: InteractionDOMEvent, cancelled: boolean, func: InteractionProcessFn | null): void {
  const events = this.normalizeToPointerData(originalEvent)
  const eventLen = events.length

  // 事件目标不是画布 → 一律视为 *upoutside（pointercancel 除外）
  const eventAppend = originalEvent.target !== this.interactionDOMElement ? 'outside' : ''

  for (let i = 0; i < eventLen; i++) {
    const event = events[i]
    const interactionData = this.getInteractionDataForPointerId(event)
    const interactionEvent = this.configureInteractionEventForDOMEvent(this.eventData, event, interactionData)

    interactionEvent.data!.originalEvent = originalEvent

    // 目标为画布或 cancel 事件才做命中
    this.processInteractive(interactionEvent, this.renderer._lastObjectRendered as InteractiveDisplayObject, func, cancelled || !eventAppend)

    this.emit(cancelled ? 'pointercancel' : 'pointerup' + eventAppend, interactionEvent)

    if (event.pointerType === 'mouse' || event.pointerType === 'pen') {
      const isRightButton = event.button === 2

      this.emit(isRightButton ? 'rightup' + eventAppend : 'mouseup' + eventAppend, interactionEvent)
    } else if (event.pointerType === 'touch') {
      this.emit(cancelled ? 'touchcancel' : 'touchend' + eventAppend, interactionEvent)
      this.releaseInteractionDataForPointerId(event.pointerId, interactionData)
    }
  }
}

InteractionManager.prototype.onPointerCancel = function (this: InteractionManager, event: InteractionDOMEvent): void {
  if (this.supportsTouchEvents && event.pointerType === 'touch') return

  this.onPointerComplete(event, true, this.processPointerCancel)
}

InteractionManager.prototype.processPointerCancel = function (this: InteractionManager, interactionEvent: InteractionEventType, displayObject: InteractiveDisplayObject): void {
  const data = interactionEvent.data!
  const id = data.identifier!

  if (displayObject.trackedPointers[id] !== undefined) {
    delete displayObject.trackedPointers[id]
    this.dispatchEvent(displayObject, 'pointercancel', interactionEvent)

    if (data.pointerType === 'touch') {
      this.dispatchEvent(displayObject, 'touchcancel', interactionEvent)
    }
  }
}

InteractionManager.prototype.onPointerUp = function (this: InteractionManager, event: InteractionDOMEvent): void {
  if (this.supportsTouchEvents && event.pointerType === 'touch') return

  this.onPointerComplete(event, false, this.processPointerUp)
}

InteractionManager.prototype.processPointerUp = function (this: InteractionManager, interactionEvent: InteractionEventType, displayObject: InteractiveDisplayObject, hit: boolean): void {
  const data = interactionEvent.data!
  const id = data.identifier!
  const trackingData = displayObject.trackedPointers[id]
  const isTouch = data.pointerType === 'touch'
  const isMouse = data.pointerType === 'mouse' || data.pointerType === 'pen'

  // 仅鼠标
  if (isMouse) {
    const isRightButton = data.button === 2
    const flags = InteractionTrackingData.FLAGS
    const test = isRightButton ? flags.RIGHT_DOWN : flags.LEFT_DOWN
    const isDown = trackingData !== undefined && trackingData.flags & test

    if (hit) {
      this.dispatchEvent(displayObject, isRightButton ? 'rightup' : 'mouseup', interactionEvent)

      if (isDown) {
        this.dispatchEvent(displayObject, isRightButton ? 'rightclick' : 'click', interactionEvent)
      }
    } else if (isDown) {
      this.dispatchEvent(displayObject, isRightButton ? 'rightupoutside' : 'mouseupoutside', interactionEvent)
    }

    // 更新按下状态
    if (trackingData) {
      if (isRightButton) {
        trackingData.rightDown = false
      } else {
        trackingData.leftDown = false
      }
    }
  }

  // Pointer/Touch/Mouse 公共部分
  if (hit) {
    this.dispatchEvent(displayObject, 'pointerup', interactionEvent)
    if (isTouch) this.dispatchEvent(displayObject, 'touchend', interactionEvent)

    if (trackingData) {
      this.dispatchEvent(displayObject, 'pointertap', interactionEvent)
      if (isTouch) {
        this.dispatchEvent(displayObject, 'tap', interactionEvent)
        // touchend 后 touch 不再 over
        trackingData.over = false
      }
    }
  } else if (trackingData) {
    this.dispatchEvent(displayObject, 'pointerupoutside', interactionEvent)
    if (isTouch) this.dispatchEvent(displayObject, 'touchendoutside', interactionEvent)
  }

  // 无 over/down 状态时才移除跟踪数据
  if (trackingData && trackingData.none) {
    delete displayObject.trackedPointers[id]
  }
}

InteractionManager.prototype.onPointerMove = function (this: InteractionManager, originalEvent: InteractionDOMEvent): void {
  if (this.supportsTouchEvents && originalEvent.pointerType === 'touch') return

  const events = this.normalizeToPointerData(originalEvent)

  if (events[0].pointerType === 'mouse') {
    this.didMove = true
    this.cursor = null
  }

  const eventLen = events.length

  for (let i = 0; i < eventLen; i++) {
    const event = events[i]
    const interactionData = this.getInteractionDataForPointerId(event)
    const interactionEvent = this.configureInteractionEventForDOMEvent(this.eventData, event, interactionData)

    interactionEvent.data!.originalEvent = originalEvent

    const interactive = event.pointerType === 'touch' ? this.moveWhenInside : true

    this.processInteractive(interactionEvent, this.renderer._lastObjectRendered as InteractiveDisplayObject, this.processPointerMove, interactive)
    this.emit('pointermove', interactionEvent)
    if (event.pointerType === 'touch') this.emit('touchmove', interactionEvent)
    if (event.pointerType === 'mouse' || event.pointerType === 'pen') this.emit('mousemove', interactionEvent)
  }

  if (events[0].pointerType === 'mouse') {
    this.setCursorMode(this.cursor)
  }
}

InteractionManager.prototype.processPointerMove = function (this: InteractionManager, interactionEvent: InteractionEventType, displayObject: InteractiveDisplayObject, hit: boolean): void {
  const data = interactionEvent.data!
  const isTouch = data.pointerType === 'touch'
  const isMouse = data.pointerType === 'mouse' || data.pointerType === 'pen'

  if (isMouse) {
    this.processPointerOverOut!(interactionEvent, displayObject, hit)
  }

  if (!this.moveWhenInside || hit) {
    this.dispatchEvent(displayObject, 'pointermove', interactionEvent)
    if (isTouch) this.dispatchEvent(displayObject, 'touchmove', interactionEvent)
    if (isMouse) this.dispatchEvent(displayObject, 'mousemove', interactionEvent)
  }
}

InteractionManager.prototype.onPointerOut = function (this: InteractionManager, originalEvent: InteractionDOMEvent): void {
  if (this.supportsTouchEvents && originalEvent.pointerType === 'touch') return

  const events = this.normalizeToPointerData(originalEvent)

  // 只有 mouse/pointer 会触发 onPointerOut，events 长度恒 1
  const event = events[0]

  if (event.pointerType === 'mouse') {
    this.mouseOverRenderer = false
    this.setCursorMode(null)
  }

  const interactionData = this.getInteractionDataForPointerId(event)
  const interactionEvent = this.configureInteractionEventForDOMEvent(this.eventData, event, interactionData)

  interactionEvent.data!.originalEvent = event

  this.processInteractive(interactionEvent, this.renderer._lastObjectRendered as InteractiveDisplayObject, this.processPointerOverOut, false)

  this.emit('pointerout', interactionEvent)
  if (event.pointerType === 'mouse' || event.pointerType === 'pen') {
    this.emit('mouseout', interactionEvent)
  } else {
    // touchleave 可能晚于 touchend，避免内存泄漏
    this.releaseInteractionDataForPointerId(interactionData.identifier as number | string)
  }
}

InteractionManager.prototype.processPointerOverOut = function (this: InteractionManager, interactionEvent: InteractionEventType, displayObject: InteractiveDisplayObject, hit: boolean): void {
  const data = interactionEvent.data!
  const id = data.identifier!
  const isMouse = data.pointerType === 'mouse' || data.pointerType === 'pen'

  let trackingData = displayObject.trackedPointers[id]

  // 刚移入 → 建立跟踪
  if (hit && !trackingData) {
    trackingData = displayObject.trackedPointers[id] = new InteractionTrackingData(id)
  }

  if (trackingData === undefined) return

  if (hit && this.mouseOverRenderer) {
    if (!trackingData.over) {
      trackingData.over = true
      this.dispatchEvent(displayObject, 'pointerover', interactionEvent)
      if (isMouse) {
        this.dispatchEvent(displayObject, 'mouseover', interactionEvent)
      }
    }

    // 更深层对象已设置 cursor 时不覆盖
    if (isMouse && this.cursor === null) {
      this.cursor = displayObject.cursor
    }
  } else if (trackingData.over) {
    trackingData.over = false
    this.dispatchEvent(displayObject, 'pointerout', this.eventData)
    if (isMouse) {
      this.dispatchEvent(displayObject, 'mouseout', interactionEvent)
    }
    // 无按下状态时可安全删除
    if (trackingData.none) {
      delete displayObject.trackedPointers[id]
    }
  }
}

InteractionManager.prototype.onPointerOver = function (this: InteractionManager, originalEvent: InteractionDOMEvent): void {
  const events = this.normalizeToPointerData(originalEvent)

  // 只有 mouse/pointer 会触发 onPointerOver，events 长度恒 1
  const event = events[0]
  const interactionData = this.getInteractionDataForPointerId(event)
  const interactionEvent = this.configureInteractionEventForDOMEvent(this.eventData, event, interactionData)

  interactionEvent.data!.originalEvent = event

  if (event.pointerType === 'mouse') {
    this.mouseOverRenderer = true
  }

  this.emit('pointerover', interactionEvent)
  if (event.pointerType === 'mouse' || event.pointerType === 'pen') {
    this.emit('mouseover', interactionEvent)
  }
}

InteractionManager.prototype.getInteractionDataForPointerId = function (this: InteractionManager, event: NormalizedPointerEvent): InteractionDataType {
  const pointerId = event.pointerId

  let interactionData: InteractionDataType

  if (pointerId === MOUSE_POINTER_ID || event.pointerType === 'mouse') {
    interactionData = this.mouse
  } else if (this.activeInteractionData[pointerId]) {
    interactionData = this.activeInteractionData[pointerId]
  } else {
    interactionData = this.interactionDataPool.pop() || new InteractionData()
    interactionData.identifier = pointerId
    this.activeInteractionData[pointerId] = interactionData
  }

  // 复制事件字段，保证 touch/pointer 特有数据可用
  interactionData._copyEvent(event)

  return interactionData
}

InteractionManager.prototype.releaseInteractionDataForPointerId = function (this: InteractionManager, pointerId: number | string): void {
  const interactionData = this.activeInteractionData[pointerId]

  if (interactionData) {
    delete this.activeInteractionData[pointerId]
    interactionData._reset()
    this.interactionDataPool.push(interactionData)
  }
}

InteractionManager.prototype.configureInteractionEventForDOMEvent = function (this: InteractionManager, interactionEvent: InteractionEventType, pointerEvent: NormalizedPointerEvent, interactionData: InteractionDataType): InteractionEventType {
  interactionEvent.data = interactionData

  this.mapPositionToPoint(interactionData.global, pointerEvent.clientX, pointerEvent.clientY)

  // 原版遗留：mapPositionToPoint 已含 resolution，这里对 touch 又除一次（忠实保留）
  if ((navigator as unknown as { isCocoonJS?: boolean }).isCocoonJS && pointerEvent.pointerType === 'touch') {
    interactionData.global.x = interactionData.global.x / this.resolution
    interactionData.global.y = interactionData.global.y / this.resolution
  }

  // 原版遗留：touch 事件把全局坐标写回事件对象
  if (pointerEvent.pointerType === 'touch') {
    pointerEvent.globalX = interactionData.global.x
    pointerEvent.globalY = interactionData.global.y
  }

  interactionData.originalEvent = pointerEvent
  interactionEvent._reset()

  return interactionEvent
}

InteractionManager.prototype.normalizeToPointerData = function (this: InteractionManager, event: InteractionDOMEvent): NormalizedPointerEvent[] {
  const normalizedEvents: NormalizedPointerEvent[] = []

  if (this.supportsTouchEvents && event instanceof TouchEvent) {
    for (let i = 0, li = event.changedTouches.length; i < li; i++) {
      const touch = event.changedTouches[i] as unknown as Record<string, unknown>

      if (typeof touch.button === 'undefined') touch.button = event.touches!.length ? 1 : 0
      if (typeof touch.buttons === 'undefined') touch.buttons = event.touches!.length ? 1 : 0
      if (typeof touch.isPrimary === 'undefined') {
        touch.isPrimary = event.touches!.length === 1 && event.type === 'touchstart'
      }
      if (typeof touch.width === 'undefined') touch.width = (touch.radiusX as number) || 1
      if (typeof touch.height === 'undefined') touch.height = (touch.radiusY as number) || 1
      if (typeof touch.tiltX === 'undefined') touch.tiltX = 0
      if (typeof touch.tiltY === 'undefined') touch.tiltY = 0
      if (typeof touch.pointerType === 'undefined') touch.pointerType = 'touch'
      if (typeof touch.pointerId === 'undefined') touch.pointerId = (touch.identifier as number) || 0
      if (typeof touch.pressure === 'undefined') touch.pressure = (touch.force as number) || 0.5
      touch.twist = 0
      touch.tangentialPressure = 0
      // layerX/Y 非标准且支持不一，offsetX/Y 在画布非页面原点时也不等价（原版 TODO）
      if (typeof touch.layerX === 'undefined') touch.layerX = touch.offsetX = touch.clientX
      if (typeof touch.layerY === 'undefined') touch.layerY = touch.offsetY = touch.clientY

      // 标记已归一化
      touch.isNormalized = true

      normalizedEvents.push(touch as unknown as NormalizedPointerEvent)
    }
  }
  // PointerEvent 继承 MouseEvent
  else if (event instanceof MouseEvent && (!this.supportsPointerEvents || !(event instanceof (window as unknown as { PointerEvent: typeof MouseEvent }).PointerEvent))) {
    const e = event as unknown as Record<string, unknown>

    if (typeof e.isPrimary === 'undefined') e.isPrimary = true
    if (typeof e.width === 'undefined') e.width = 1
    if (typeof e.height === 'undefined') e.height = 1
    if (typeof e.tiltX === 'undefined') e.tiltX = 0
    if (typeof e.tiltY === 'undefined') e.tiltY = 0
    if (typeof e.pointerType === 'undefined') e.pointerType = 'mouse'
    if (typeof e.pointerId === 'undefined') e.pointerId = MOUSE_POINTER_ID
    if (typeof e.pressure === 'undefined') e.pressure = 0.5
    e.twist = 0
    e.tangentialPressure = 0

    // 标记已归一化
    e.isNormalized = true

    normalizedEvents.push(e as unknown as NormalizedPointerEvent)
  } else {
    normalizedEvents.push(event as unknown as NormalizedPointerEvent)
  }

  return normalizedEvents
}

InteractionManager.prototype.destroy = function (this: InteractionManager): void {
  this.removeEvents()

  this.removeAllListeners()

  this.renderer = null as unknown as SystemRendererType

  this.mouse = null as unknown as InteractionDataType

  this.eventData = null as unknown as InteractionEventType

  this.interactionDOMElement = null

  this.onPointerDown = null
  this.processPointerDown = null

  this.onPointerUp = null
  this.processPointerUp = null

  this.onPointerCancel = null
  this.processPointerCancel = null

  this.onPointerMove = null
  this.processPointerMove = null

  this.onPointerOut = null
  this.processPointerOverOut = null

  this.onPointerOver = null

  this._tempPoint = null as unknown as PointType
}

WebGLRenderer.registerPlugin('interaction', InteractionManager as never)
CanvasRenderer.registerPlugin('interaction', InteractionManager as never)