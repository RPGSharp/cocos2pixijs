/**
 * P1-4 浏览器测试：interaction / accessibility
 *
 * 1. 导出面 + 插件自动实例化 + DisplayObject 混入 + 真实 DOM 指针事件（CI 可运行）；
 * 2. TAB 激活无障碍层 → 按钮 div 映射/点击 → 鼠标移动停用（CI 可运行）；
 * 3. 与原版 PIXI 的事件序列逐项对比（依赖 RPG Maker MV 项目自带的 pixi.js，
 *    MV_PROJECT 可指定路径；CI 无该项目时自动跳过）。
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { expect, test } from '@playwright/test'
import type { Page } from '@playwright/test'
import { resolveMvProject } from '../../scripts/lib/mv-project.mjs'

const here = path.resolve(fileURLToPath(new URL('.', import.meta.url)))
const fixture = path.resolve(here, '../fixtures/harness.html')
const mvRoot = resolveMvProject(path.resolve(here, '../../../Project1'))
const originalPixi = path.join(mvRoot, 'js/libs/pixi.js')

test('interaction/accessibility：导出面 / 插件自动实例化 / 混入 / 真实指针事件', async ({ page }) => {
  const errors: string[] = []

  page.on('pageerror', (e) => errors.push(String(e)))
  await page.goto(`file://${fixture}`)

  const setup = await page.evaluate(() => {
    const w = window as unknown as Record<string, any>
    const P = w.PIXI

    const surface = {
      interactionKeys: Object.keys(P.interaction),
      accessibilityKeys: Object.keys(P.accessibility),
    }

    const renderer = new P.WebGLRenderer(200, 150, { backgroundColor: 0x000000 })

    // 夹具环境归一：cocos2d.js 会给 body 加 transform（绝对定位包含块变为 body），
    // 去掉默认 margin 使画布原点与视口原点一致
    document.body.style.margin = '0px'
    document.body.appendChild(renderer.view)
    renderer.view.style.position = 'absolute'
    renderer.view.style.left = '0px'
    renderer.view.style.top = '0px'

    const plugins = {
      interaction: renderer.plugins.interaction instanceof P.interaction.InteractionManager,
      accessibility: renderer.plugins.accessibility instanceof P.accessibility.AccessibilityManager,
    }

    const canvasRenderer = new P.CanvasRenderer(64, 64)
    const canvasPlugins = {
      interaction: canvasRenderer.plugins.interaction instanceof P.interaction.InteractionManager,
      accessibility: canvasRenderer.plugins.accessibility instanceof P.accessibility.AccessibilityManager,
    }

    canvasRenderer.destroy(true)

    const stage = new P.Container()
    const mixin = {
      interactive: stage.interactive,
      interactiveChildren: stage.interactiveChildren,
      hitArea: stage.hitArea,
      buttonMode: stage.buttonMode,
      cursor: stage.cursor,
      accessible: stage.accessible,
      accessibleTitle: stage.accessibleTitle,
      tabIndex: stage.tabIndex,
      _accessibleActive: stage._accessibleActive,
      _accessibleDiv: stage._accessibleDiv,
    }

    const canvas = document.createElement('canvas')

    canvas.width = 32
    canvas.height = 32
    const ctx = canvas.getContext('2d')!

    ctx.fillStyle = '#ff0000'
    ctx.fillRect(0, 0, 32, 32)

    const sprite = new P.Sprite(P.Texture.fromCanvas(canvas))

    sprite.position.set(50, 50)
    sprite.interactive = true
    sprite.buttonMode = true
    stage.addChild(sprite)

    const events: string[] = []
    const types = ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click', 'pointertap', 'tap', 'pointerover', 'mouseover', 'pointerout', 'mouseout', 'pointermove', 'mousemove']

    for (const t of types) sprite.on(t, () => events.push(t))

    w.__i = { renderer, sprite, events }
    renderer.render(stage)

    return { surface, plugins, canvasPlugins, mixin, spriteCursor: sprite.cursor }
  })

  expect(errors).toEqual([])
  expect(setup.surface.interactionKeys).toEqual(['InteractionData', 'InteractionManager', 'interactiveTarget', 'InteractionTrackingData', 'InteractionEvent'])
  expect(setup.surface.accessibilityKeys).toEqual(['accessibleTarget', 'AccessibilityManager'])
  expect(setup.plugins).toEqual({ interaction: true, accessibility: true })
  expect(setup.canvasPlugins).toEqual({ interaction: true, accessibility: true })
  expect(setup.mixin).toEqual({
    interactive: false,
    interactiveChildren: true,
    hitArea: null,
    buttonMode: false,
    cursor: null,
    accessible: false,
    accessibleTitle: null,
    tabIndex: 0,
    _accessibleActive: false,
    _accessibleDiv: false,
  })
  expect(setup.spriteCursor).toBe('pointer')

  // 真实鼠标：先移出画布，再移入精灵 → 按下 → 抬起
  await page.mouse.move(300, 300)
  await page.mouse.move(66, 66)

  const overState = await page.evaluate(() => {
    const w = window as unknown as Record<string, any>
    return {
      cursor: w.__i.renderer.view.style.cursor,
      global: [w.__i.renderer.plugins.interaction.mouse.global.x, w.__i.renderer.plugins.interaction.mouse.global.y],
    }
  })

  expect(overState.cursor).toBe('pointer')
  expect(overState.global).toEqual([66, 66])

  await page.mouse.down()
  await page.mouse.up()
  await page.mouse.move(5, 5)

  const result = await page.evaluate(() => {
    const w = window as unknown as Record<string, any>
    return {
      events: w.__i.events as string[],
      cursor: w.__i.renderer.view.style.cursor as string,
      tracked: Object.keys(w.__i.sprite.trackedPointers).length,
    }
  })

  expect(errors).toEqual([])
  // 关键事件齐备且顺序正确：mouseover 先于 mousedown；click 在 mouseup 之后
  expect(result.events).toContain('mouseover')
  expect(result.events).toContain('mousedown')
  expect(result.events).toContain('mouseup')
  expect(result.events).toContain('click')
  expect(result.events).toContain('pointertap')
  expect(result.events).toContain('mouseout')
  expect(result.events.indexOf('mousedown')).toBeLessThan(result.events.indexOf('mouseup'))
  expect(result.events.indexOf('mouseup')).toBeLessThan(result.events.indexOf('click'))
  expect(result.events.indexOf('mouseover')).toBeLessThan(result.events.indexOf('mousedown'))
  // 移出精灵后光标回到 default（inherit），跟踪数据清理
  expect(result.cursor).toBe('inherit')
  expect(result.tracked).toBe(0)
})

test('accessibility：TAB 激活 → 按钮 div 映射与点击 → 鼠标移动停用', async ({ page }) => {
  const errors: string[] = []

  page.on('pageerror', (e) => errors.push(String(e)))
  await page.goto(`file://${fixture}`)

  await page.evaluate(() => {
    const w = window as unknown as Record<string, any>
    const P = w.PIXI
    const renderer = new P.WebGLRenderer(200, 150, { backgroundColor: 0x000000 })

    document.body.style.margin = '0px'
    document.body.appendChild(renderer.view)
    renderer.view.style.position = 'absolute'
    renderer.view.style.left = '0px'
    renderer.view.style.top = '0px'

    const stage = new P.Container()
    const acc = new P.Container()

    acc.accessible = true
    acc.interactive = true
    acc.hitArea = new P.Rectangle(10, 10, 80, 60)
    acc.accessibleTitle = '测试按钮'
    acc.tabIndex = 2

    const events: string[] = []

    acc.on('click', () => events.push('click'))
    acc.on('mouseover', () => events.push('mouseover'))
    acc.on('mouseout', () => events.push('mouseout'))
    stage.addChild(acc)

    w.__a = { renderer, stage, acc, events }
    renderer.render(stage)
  })

  // TAB 激活无障碍层
  await page.keyboard.press('Tab')
  await page.evaluate(() => {
    const w = window as unknown as Record<string, any>
    w.__a.renderer.render(w.__a.stage)
  })

  const active = await page.evaluate(() => {
    const w = window as unknown as Record<string, any>
    const a = w.__a
    const manager = a.renderer.plugins.accessibility
    const div = a.acc._accessibleDiv
    return {
      isActive: manager.isActive,
      divAttached: manager.div.parentNode === a.renderer.view.parentNode,
      hasDiv: !!div,
      title: div ? div.title : null,
      tabIndex: div ? div.tabIndex : null,
      left: div ? div.style.left : null,
      top: div ? div.style.top : null,
      width: div ? div.style.width : null,
      height: div ? div.style.height : null,
      children: manager.children.length,
    }
  })

  expect(errors).toEqual([])
  expect(active.isActive).toBe(true)
  expect(active.divAttached).toBe(true)
  expect(active.hasDiv).toBe(true)
  expect(active.title).toBe('测试按钮')
  expect(active.tabIndex).toBe(2)
  expect(active.left).toBe('10px')
  expect(active.top).toBe('10px')
  expect(active.width).toBe('80px')
  expect(active.height).toBe('60px')
  expect(active.children).toBe(1)

  // 点击按钮 div → InteractionManager.dispatchEvent(click)；focus → mouseover
  const clicked = await page.evaluate(() => {
    const w = window as unknown as Record<string, any>
    const div = w.__a.acc._accessibleDiv as HTMLButtonElement

    div.focus()
    div.click()
    div.blur()

    return w.__a.events as string[]
  })

  expect(clicked).toEqual(['mouseover', 'click', 'mouseout'])

  // 鼠标移动 → 停用，div 从 DOM 移除
  await page.mouse.move(100, 100)

  const inactive = await page.evaluate(() => {
    const w = window as unknown as Record<string, any>
    const manager = w.__a.renderer.plugins.accessibility
    return {
      isActive: manager.isActive,
      divAttached: manager.div.parentNode !== null,
    }
  })

  expect(inactive.isActive).toBe(false)
  expect(inactive.divAttached).toBe(false)
  expect(errors).toEqual([])
})

/**
 * 与原版共用的场景脚本：CanvasRenderer + 可交互目标 +（可选）无障碍容器。
 * useSprite=true：Sprite 目标（containsPoint 命中路径），不含无障碍容器——
 * 原版 updateAccessibleObjects 对无 children 的叶子对象会抛错（忠实保留的怪癖），
 * 故 TAB 流程只在纯 Container 场景验证。
 * useSprite=false：Container + hitArea 目标 + 无障碍容器（hitArea 区域分离）。
 */
function setupInteractionScene(useSprite: boolean): void {
  const w = window as unknown as Record<string, any>
  const P = w.PIXI
  const renderer = new P.CanvasRenderer(200, 150, { backgroundColor: 0x000000 })

  // 夹具环境归一：cocos2d.js 会给 body 加 transform（绝对定位包含块变为 body），
  // 去掉默认 margin 使画布原点与视口原点一致（原版夹具无 cocos2d.js，同样归一）
  document.body.style.margin = '0px'
  document.body.appendChild(renderer.view)
  renderer.view.style.position = 'absolute'
  renderer.view.style.left = '0px'
  renderer.view.style.top = '0px'

  const stage = new P.Container()
  const events: string[] = []
  const types = ['pointerdown', 'mousedown', 'rightdown', 'pointerup', 'mouseup', 'rightup', 'click', 'rightclick', 'pointertap', 'tap', 'pointerover', 'mouseover', 'pointerout', 'mouseout', 'pointermove', 'mousemove', 'mouseupoutside', 'pointerupoutside']

  let target: any

  if (useSprite) {
    const canvas = document.createElement('canvas')

    canvas.width = 32
    canvas.height = 32
    const ctx = canvas.getContext('2d')!

    ctx.fillStyle = '#ff0000'
    ctx.fillRect(0, 0, 32, 32)

    target = new P.Sprite(P.Texture.fromCanvas(canvas))
    target.position.set(50, 50)
  } else {
    target = new P.Container()
    target.hitArea = new P.Rectangle(50, 50, 32, 32)
  }

  target.interactive = true
  target.buttonMode = true
  stage.addChild(target)

  for (const t of types) target.on(t, () => events.push(t))

  let acc: any = null

  if (!useSprite) {
    acc = new P.Container()
    acc.accessible = true
    acc.interactive = true
    acc.hitArea = new P.Rectangle(120, 90, 60, 40)
    acc.accessibleTitle = 'A11Y'
    acc.tabIndex = 2
    acc.on('click', () => events.push('a11y-click'))
    stage.addChild(acc)
  }

  renderer.render(stage)
  w.__i = { renderer, stage, target, acc, events }
}

/** 与原版共用的驱动序列：真实鼠标/键盘事件后收集状态 */
async function driveAndCollect(page: Page, withA11y: boolean): Promise<Record<string, unknown>> {
  await page.mouse.move(300, 300)
  await page.mouse.move(66, 66)
  await page.mouse.down()
  await page.mouse.up()
  await page.mouse.move(5, 5)
  await page.mouse.move(66, 66)
  await page.mouse.down({ button: 'right' })
  await page.mouse.up({ button: 'right' })
  await page.mouse.move(300, 300)

  let activeState: Record<string, unknown> | null = null

  if (withA11y) {
    // TAB 激活无障碍 → 渲染一帧映射 div → 点击按钮 → 鼠标移动停用
    await page.keyboard.press('Tab')
    await page.evaluate(() => {
      const w = window as unknown as Record<string, any>
      w.__i.renderer.render(w.__i.stage)
    })

    activeState = await page.evaluate(() => {
      const w = window as unknown as Record<string, any>
      const manager = w.__i.renderer.plugins.accessibility
      const div = w.__i.acc._accessibleDiv
      return {
        isActive: manager.isActive,
        title: div ? div.title : null,
        tabIndex: div ? div.tabIndex : null,
        left: div ? div.style.left : null,
        top: div ? div.style.top : null,
      }
    })

    await page.evaluate(() => {
      const w = window as unknown as Record<string, any>
      ;(w.__i.acc._accessibleDiv as HTMLButtonElement).click()
    })
    await page.mouse.move(100, 100)
  }

  return page.evaluate((active) => {
    const w = window as unknown as Record<string, any>
    const manager = w.__i.renderer.plugins.accessibility
    return {
      events: w.__i.events,
      active,
      deactivated: active ? manager.isActive === false : null,
      cursor: w.__i.renderer.view.style.cursor,
      tracked: Object.keys(w.__i.target.trackedPointers).length,
      mouseGlobal: [w.__i.renderer.plugins.interaction.mouse.global.x, w.__i.renderer.plugins.interaction.mouse.global.y],
    }
  }, activeState)
}

test('interaction/accessibility 事件序列与原版 PIXI 逐项一致', async ({ browser }) => {
  if (!fs.existsSync(originalPixi)) {
    test.skip(true, '缺少 RPG Maker MV 项目（CI 环境）')

    return
  }

  const harness = fs.readFileSync(fixture, 'utf-8')

  // 两轮对照：Sprite 场景（containsPoint 路径）与纯 Container 场景（hitArea + 无障碍）
  for (const useSprite of [true, false]) {
    const setupScript = `<script>(${setupInteractionScene.toString()})(${useSprite})</script>`
    const tag = useSprite ? 'sprite' : 'container'

    // 兼容层夹具：harness + 场景脚本
    const compatFixture = path.resolve(here, `../fixtures/harness-interaction-${tag}-compat.local.html`)

    fs.writeFileSync(compatFixture, harness.replace('</body>', `${setupScript}\n</body>`))

    // 原版夹具：MV 项目自带 pixi.js + 相同场景脚本
    const originalFixture = path.resolve(here, `../fixtures/harness-interaction-${tag}-original.local.html`)

    fs.writeFileSync(originalFixture,
      `<!DOCTYPE html><html><head><meta charset="UTF-8"></head><body>` +
      `<script src="file://${originalPixi}"></script>${setupScript}</body></html>`)

    const results: Array<Record<string, unknown>> = []

    for (const file of [compatFixture, originalFixture]) {
      const page = await browser.newPage()
      const errors: string[] = []

      page.on('pageerror', (e) => errors.push(String(e)))
      await page.goto(`file://${file}`)
      results.push(await driveAndCollect(page, !useSprite))
      expect(errors).toEqual([])
      await page.close()
    }

    expect(results[0]).toEqual(results[1])
  }
})