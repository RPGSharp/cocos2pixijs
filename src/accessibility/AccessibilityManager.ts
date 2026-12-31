/**
 * PIXI.accessibility.AccessibilityManager —— 无障碍管理器（对照 pixi.js 7315-7809 行）
 *
 * 关键语义：
 * - 加载时 delayMixin(DisplayObject.prototype, accessibleTarget)，
 *   并向 WebGLRenderer/CanvasRenderer registerPlugin('accessibility')（渲染器构造即实例化）；
 * - 移动端（isMobile.tablet/phone 且非 CocoonJS）构造时创建 1px 红色 touch hook 按钮，
 *   focus 后激活并移除；
 * - TAB（keyCode 9）激活：document mousemove（capture）→ 停用；
 *   renderer.on('postrender', update)；div 挂到 view.parentNode；
 * - update：renderingToScreen 守卫 → 递归收集 accessible && interactive 对象 →
 *   renderId  stamp 淘汰陈旧 div（回池）→ hitArea/worldTransform 或 getBounds+capHitArea 映射；
 * - addChild 的按钮 div 绑定 click/focus/focusout → InteractionManager.dispatchEvent
 *   （click/mouseover/mouseout）；
 * - 忠实保留的原版怪癖：
 *   1. deactivate 移除 mousemove 时不带 capture 标志（与添加时不对称，监听实际残留）；
 *   2. addChild 默认标题用 this.tabIndex（管理器自身无此属性 → 'displayObject undefined'）；
 *   3. destroy 置 children[i].div = null（而非 _accessibleDiv，原版笔误）；
 *   4. updateAccessibleObjects 对无 children 的叶子对象不做守卫（原版同样抛错）。
 */
import * as mixins from '../utils/mixins'
import { isMobile } from '../utils/isMobile'
import { removeItems } from '../utils'
import { DisplayObject } from '../display/DisplayObject'
import type { DisplayObject as DisplayObjectType } from '../display/DisplayObject'
import type { SystemRenderer as SystemRendererType } from '../renderers/SystemRenderer'
import { WebGLRenderer } from '../renderers/webgl/WebGLRenderer'
import { CanvasRenderer } from '../renderers/canvas/CanvasRenderer'
import { accessibleTarget } from './accessibleTarget'
import type { AccessibleTarget } from './accessibleTarget'

// 无障碍属性混入 DisplayObject 原型（入口 performMixins 执行）
mixins.delayMixin(DisplayObject.prototype, accessibleTarget)

const KEY_CODE_TAB = 9

const DIV_TOUCH_SIZE = 100
const DIV_TOUCH_POS_X = 0
const DIV_TOUCH_POS_Y = 0
const DIV_TOUCH_ZINDEX = 2

const DIV_HOOK_SIZE = 1
const DIV_HOOK_POS_X = -1000
const DIV_HOOK_POS_Y = -1000
const DIV_HOOK_ZINDEX = 2

/** 参与无障碍遍历的显示对象形状（混入 accessibleTarget/interactiveTarget 后） */
export type AccessibleDisplayObject = DisplayObjectType & AccessibleTarget & {
  children?: AccessibleDisplayObject[]
  /** update 时写入的渲染帧 stamp */
  renderId?: number
  hitArea?: { x: number; y: number; width: number; height: number } | null
  /** 原版 destroy 笔误写入的属性（忠实保留） */
  div?: unknown
}

/** 本管理器需要的渲染器面（SystemRenderer + 子类渲染状态/插件表） */
export type AccessibilityRenderer = SystemRendererType & {
  renderingToScreen: boolean
  plugins: Record<string, unknown>
}

/** _onClick/_onFocus/_onFocusOut 依赖的交互管理器最小面 */
interface InteractionManagerLike {
  eventData: unknown
  dispatchEvent(displayObject: DisplayObjectType, eventString: string, eventData: unknown): void
}

/** 按钮 div 上挂的反向引用（原版语义） */
type AccessibleDiv = HTMLButtonElement & { displayObject?: AccessibleDisplayObject }

export interface AccessibilityManager {
  div: HTMLDivElement | null
  pool: AccessibleDiv[] | null
  renderId: number
  debug: boolean
  renderer: AccessibilityRenderer
  children: AccessibleDisplayObject[] | null
  isActive: boolean
  isMobileAccessabillity: boolean
  _onKeyDown: (e: KeyboardEvent) => void
  _onMouseMove: () => void
  createTouchHook(): void
  activate(): void
  deactivate(): void
  updateAccessibleObjects(displayObject: AccessibleDisplayObject): void
  update(): void
  capHitArea(hitArea: { x: number; y: number; width: number; height: number }): void
  addChild(displayObject: AccessibleDisplayObject): void
  _onClick(e: MouseEvent): void
  _onFocus(e: FocusEvent): void
  _onFocusOut(e: FocusEvent): void
  destroy(): void
}

export interface AccessibilityManagerConstructor {
  new (renderer: AccessibilityRenderer): AccessibilityManager
  (renderer: AccessibilityRenderer): void
  prototype: AccessibilityManager
}

export const AccessibilityManager = function (this: AccessibilityManager, renderer: AccessibilityRenderer) {
  if ((isMobile.tablet || isMobile.phone) && !(navigator as unknown as { isCocoonJS?: boolean }).isCocoonJS) {
    this.createTouchHook()
  }

  // 覆盖在渲染器画布上的 div 容器，无障碍按钮 div 挂在其下
  const div = document.createElement('div')

  div.style.width = DIV_TOUCH_SIZE + 'px'
  div.style.height = DIV_TOUCH_SIZE + 'px'
  div.style.position = 'absolute'
  // 原版即 top 用 POS_X、left 用 POS_Y（两者均为 0，忠实保留）
  div.style.top = DIV_TOUCH_POS_X + 'px'
  div.style.left = DIV_TOUCH_POS_Y + 'px'
  div.style.zIndex = String(DIV_TOUCH_ZINDEX)

  this.div = div

  this.pool = []

  this.renderId = 0

  this.debug = false

  this.renderer = renderer

  this.children = []

  this._onKeyDown = this._onKeyDown.bind(this)
  this._onMouseMove = this._onMouseMove.bind(this)

  this.isActive = false
  this.isMobileAccessabillity = false

  // 监听 TAB，按下后激活无障碍层
  window.addEventListener('keydown', this._onKeyDown, false)
} as AccessibilityManagerConstructor

AccessibilityManager.prototype.createTouchHook = function (this: AccessibilityManager): void {
  const hookDiv = document.createElement('button')

  hookDiv.style.width = DIV_HOOK_SIZE + 'px'
  hookDiv.style.height = DIV_HOOK_SIZE + 'px'
  hookDiv.style.position = 'absolute'
  hookDiv.style.top = DIV_HOOK_POS_X + 'px'
  hookDiv.style.left = DIV_HOOK_POS_Y + 'px'
  hookDiv.style.zIndex = String(DIV_HOOK_ZINDEX)
  hookDiv.style.backgroundColor = '#FF0000'
  hookDiv.title = 'HOOK DIV'

  hookDiv.addEventListener('focus', () => {
    this.isMobileAccessabillity = true
    this.activate()
    document.body.removeChild(hookDiv)
  })

  document.body.appendChild(hookDiv)
}

AccessibilityManager.prototype.activate = function (this: AccessibilityManager): void {
  if (this.isActive) {
    return
  }

  this.isActive = true

  window.document.addEventListener('mousemove', this._onMouseMove, true)
  window.removeEventListener('keydown', this._onKeyDown, false)

  this.renderer.on('postrender', this.update, this)

  if (this.renderer.view.parentNode) {
    this.renderer.view.parentNode.appendChild(this.div!)
  }
}

AccessibilityManager.prototype.deactivate = function (this: AccessibilityManager): void {
  if (!this.isActive || this.isMobileAccessabillity) {
    return
  }

  this.isActive = false

  // 原版怪癖：添加时 capture=true，移除时不带 capture（监听实际残留）
  window.document.removeEventListener('mousemove', this._onMouseMove)
  window.addEventListener('keydown', this._onKeyDown, false)

  this.renderer.off('postrender', this.update)

  if (this.div!.parentNode) {
    this.div!.parentNode.removeChild(this.div!)
  }
}

AccessibilityManager.prototype.updateAccessibleObjects = function (this: AccessibilityManager, displayObject: AccessibleDisplayObject): void {
  if (!displayObject.visible) {
    return
  }

  if (displayObject.accessible && displayObject.interactive) {
    if (!displayObject._accessibleActive) {
      this.addChild(displayObject)
    }

    displayObject.renderId = this.renderId
  }

  // 原版对叶子对象（无 children）不做守卫，忠实保留
  const children = displayObject.children!

  for (let i = children.length - 1; i >= 0; i--) {
    this.updateAccessibleObjects(children[i])
  }
}

AccessibilityManager.prototype.update = function (this: AccessibilityManager): void {
  if (!this.renderer.renderingToScreen) {
    return
  }

  this.updateAccessibleObjects(this.renderer._lastObjectRendered as AccessibleDisplayObject)

  const rect = this.renderer.view.getBoundingClientRect()
  const sx = rect.width / this.renderer.width
  const sy = rect.height / this.renderer.height

  let div: HTMLDivElement | AccessibleDiv = this.div!

  div.style.left = rect.left + 'px'
  div.style.top = rect.top + 'px'
  div.style.width = this.renderer.width + 'px'
  div.style.height = this.renderer.height + 'px'

  for (let i = 0; i < this.children!.length; i++) {
    const child = this.children![i]

    if (child.renderId !== this.renderId) {
      child._accessibleActive = false

      removeItems(this.children!, i, 1)
      this.div!.removeChild(child._accessibleDiv as HTMLButtonElement)
      this.pool!.push(child._accessibleDiv as AccessibleDiv)
      child._accessibleDiv = null

      i--

      if (this.children!.length === 0) {
        this.deactivate()
      }
    } else {
      // 将 div 映射到显示对象位置
      div = child._accessibleDiv as AccessibleDiv
      const hitArea = child.hitArea
      const wt = child.worldTransform

      if (child.hitArea) {
        div.style.left = (wt.tx + hitArea!.x * wt.a) * sx + 'px'
        div.style.top = (wt.ty + hitArea!.y * wt.d) * sy + 'px'

        div.style.width = hitArea!.width * wt.a * sx + 'px'
        div.style.height = hitArea!.height * wt.d * sy + 'px'
      } else {
        const bounds = child.getBounds()

        this.capHitArea(bounds)

        div.style.left = bounds.x * sx + 'px'
        div.style.top = bounds.y * sy + 'px'

        div.style.width = bounds.width * sx + 'px'
        div.style.height = bounds.height * sy + 'px'
      }
    }
  }

  this.renderId++
}

AccessibilityManager.prototype.capHitArea = function (this: AccessibilityManager, hitArea: { x: number; y: number; width: number; height: number }): void {
  if (hitArea.x < 0) {
    hitArea.width += hitArea.x
    hitArea.x = 0
  }

  if (hitArea.y < 0) {
    hitArea.height += hitArea.y
    hitArea.y = 0
  }

  if (hitArea.x + hitArea.width > this.renderer.width) {
    hitArea.width = this.renderer.width - hitArea.x
  }

  if (hitArea.y + hitArea.height > this.renderer.height) {
    hitArea.height = this.renderer.height - hitArea.y
  }
}

AccessibilityManager.prototype.addChild = function (this: AccessibilityManager, displayObject: AccessibleDisplayObject): void {
  let div = this.pool!.pop()

  if (!div) {
    div = document.createElement('button') as AccessibleDiv

    div.style.width = DIV_TOUCH_SIZE + 'px'
    div.style.height = DIV_TOUCH_SIZE + 'px'
    div.style.backgroundColor = this.debug ? 'rgba(255,0,0,0.5)' : 'transparent'
    div.style.position = 'absolute'
    div.style.zIndex = String(DIV_TOUCH_ZINDEX)
    div.style.borderStyle = 'none'

    div.addEventListener('click', this._onClick.bind(this))
    div.addEventListener('focus', this._onFocus.bind(this))
    div.addEventListener('focusout', this._onFocusOut.bind(this))
  }

  if (displayObject.accessibleTitle) {
    div.title = displayObject.accessibleTitle
  } else if (!displayObject.accessibleTitle && !displayObject.accessibleHint) {
    // 原版怪癖：管理器自身无 tabIndex 属性 → 'displayObject undefined'
    div.title = 'displayObject ' + (this as unknown as { tabIndex?: number }).tabIndex
  }

  if (displayObject.accessibleHint) {
    div.setAttribute('aria-label', displayObject.accessibleHint)
  }

  displayObject._accessibleActive = true
  displayObject._accessibleDiv = div
  div.displayObject = displayObject

  this.children!.push(displayObject)
  this.div!.appendChild(displayObject._accessibleDiv as HTMLButtonElement)
  ;(displayObject._accessibleDiv as HTMLButtonElement).tabIndex = displayObject.tabIndex
}

AccessibilityManager.prototype._onClick = function (this: AccessibilityManager, e: MouseEvent): void {
  const interactionManager = this.renderer.plugins.interaction as InteractionManagerLike

  interactionManager.dispatchEvent((e.target as AccessibleDiv).displayObject!, 'click', interactionManager.eventData)
}

AccessibilityManager.prototype._onFocus = function (this: AccessibilityManager, e: FocusEvent): void {
  const interactionManager = this.renderer.plugins.interaction as InteractionManagerLike

  interactionManager.dispatchEvent((e.target as AccessibleDiv).displayObject!, 'mouseover', interactionManager.eventData)
}

AccessibilityManager.prototype._onFocusOut = function (this: AccessibilityManager, e: FocusEvent): void {
  const interactionManager = this.renderer.plugins.interaction as InteractionManagerLike

  interactionManager.dispatchEvent((e.target as AccessibleDiv).displayObject!, 'mouseout', interactionManager.eventData)
}

AccessibilityManager.prototype._onKeyDown = function (this: AccessibilityManager, e: KeyboardEvent): void {
  if (e.keyCode !== KEY_CODE_TAB) {
    return
  }

  this.activate()
}

AccessibilityManager.prototype._onMouseMove = function (this: AccessibilityManager): void {
  this.deactivate()
}

AccessibilityManager.prototype.destroy = function (this: AccessibilityManager): void {
  this.div = null

  for (let i = 0; i < this.children!.length; i++) {
    // 原版笔误：置 .div 而非 ._accessibleDiv（忠实保留）
    this.children![i].div = null
  }

  window.document.removeEventListener('mousemove', this._onMouseMove)
  window.removeEventListener('keydown', this._onKeyDown)

  this.pool = null
  this.children = null
  this.renderer = null as unknown as AccessibilityRenderer
}

WebGLRenderer.registerPlugin('accessibility', AccessibilityManager as never)
CanvasRenderer.registerPlugin('accessibility', AccessibilityManager as never)