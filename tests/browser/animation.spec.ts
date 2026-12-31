/**
 * P1-2 浏览器测试：Ticker / Spritesheet / AnimatedSprite
 *
 * 1. 结构 + 自然 rAF 推进 + 渲染断言（CI 可运行，夹具 harness.html）；
 * 2. 与原版 PIXI 的动画场景逐像素对比（依赖 RPG Maker MV 项目自带的 pixi.js，
 *    MV_PROJECT 可指定路径；CI 无该项目时自动跳过）。
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { expect, test } from '@playwright/test'
import pixelmatch from 'pixelmatch'
import { PNG } from 'pngjs'
import { resolveMvProject } from '../../scripts/lib/mv-project.mjs'

const here = path.resolve(fileURLToPath(new URL('.', import.meta.url)))
const fixture = path.resolve(here, '../fixtures/harness.html')
const mvRoot = resolveMvProject(path.resolve(here, '../../../Project1'))
const originalPixi = path.join(mvRoot, 'js/libs/pixi.js')

test('动画模块：ticker 自然推进 / 图集解析 / 帧动画 / 导出面', async ({ page }) => {
  const errors: string[] = []

  page.on('pageerror', (e) => errors.push(String(e)))
  await page.goto(`file://${fixture}`)

  const result = await page.evaluate(async () => {
    const w = window as unknown as Record<string, any>
    const P = w.PIXI

    // ---- 导出面（v4.5.4：AnimatedSprite 仅在 extras；ticker 为命名空间） ----
    const exportSurface = {
      tickerNs: typeof P.ticker === 'object' && typeof P.ticker.Ticker === 'function',
      shared: P.ticker.shared instanceof P.ticker.Ticker,
      sharedAutoStart: P.ticker.shared.autoStart === true,
      spritesheet: typeof P.Spritesheet === 'function',
      batchSize: P.Spritesheet.BATCH_SIZE === 1000,
      extrasAnimated: typeof P.extras.AnimatedSprite === 'function',
      notTopLevel: !('AnimatedSprite' in P),
      updatePriority: P.UPDATE_PRIORITY.HIGH === 25,
    }

    // ---- shared.destroy 防销毁 ----
    const headBefore = P.ticker.shared._head

    P.ticker.shared.destroy()
    const sharedProtected = P.ticker.shared._head === headBefore

    // ---- Ticker：手动 update 计时 ----
    const ticker = new P.ticker.Ticker()
    const deltas: number[] = []

    ticker.add((dt: number) => deltas.push(dt))
    ticker.update(1000)
    ticker.update(1016.66)
    const tickerTiming = {
      first: deltas.length === 2,
      capped: Math.abs(deltas[0] - 100 * P.settings.TARGET_FPMS) < 1e-9,
      scaled: Math.abs(deltas[1] - 16.66 * P.settings.TARGET_FPMS) < 1e-9,
      fps: Math.abs(ticker.FPS - 1000 / 16.66) < 1e-6,
    }

    ticker.destroy()

    // ---- Spritesheet：图集解析（普通/旋转/裁剪 + @2x 分辨率） ----
    const atlas = document.createElement('canvas')

    atlas.width = 128
    atlas.height = 64
    const actx = atlas.getContext('2d')!

    actx.fillStyle = '#ff0000'
    actx.fillRect(0, 0, 32, 24) // normal
    actx.fillStyle = '#00ff00'
    actx.fillRect(32, 0, 24, 32) // rotated（存储为 24×32）
    actx.fillStyle = '#0000ff'
    actx.fillRect(64, 0, 20, 16) // trimmed
    const baseTexture = P.Texture.fromCanvas(atlas).baseTexture
    const sheetData = {
      frames: {
        'anim-0': { frame: { x: 0, y: 0, w: 32, h: 24 }, sourceSize: { w: 32, h: 24 }, spriteSourceSize: { x: 0, y: 0, w: 32, h: 24 } },
        'anim-1': { frame: { x: 32, y: 0, w: 24, h: 32 }, rotated: true, sourceSize: { w: 32, h: 24 }, spriteSourceSize: { x: 0, y: 0, w: 32, h: 24 } },
        'anim-2': { frame: { x: 64, y: 0, w: 20, h: 16 }, trimmed: true, sourceSize: { w: 32, h: 24 }, spriteSourceSize: { x: 6, y: 4, w: 20, h: 16 } },
      },
      meta: { scale: '1' },
    }
    const sheet = new P.Spritesheet(baseTexture, sheetData)
    const parsed = await new Promise<Record<string, any>>((resolve) => sheet.parse(resolve))
    const spritesheet = {
      count: Object.keys(parsed).length === 3,
      rotated: parsed['anim-1'].rotate === 2 && parsed['anim-1'].frame.width === 32,
      trimmed: parsed['anim-2'].trim.x === 6 && parsed['anim-2'].trim.y === 4,
      cached: P.Texture.fromFrame('anim-0') === parsed['anim-0'],
      resolution: (() => {
        // 独立 baseTexture：_updateResolution 会回写 resolution 并 update()
        const atlas2 = document.createElement('canvas')

        atlas2.width = 128
        atlas2.height = 64
        const s2 = new P.Spritesheet(P.Texture.fromCanvas(atlas2).baseTexture, sheetData, 'sheet@2x.png')

        return s2.resolution === 2
      })(),
    }

    // ---- AnimatedSprite：构造 / 帧控制 / durations ----
    const frames = ['anim-0', 'anim-1', 'anim-2'].map((id) => P.Texture.fromFrame(id))
    const anim = new P.extras.AnimatedSprite(frames)
    const animBasics = {
      isSprite: anim instanceof P.Sprite,
      totalFrames: anim.totalFrames === 3,
      initial: anim.currentFrame === 0 && anim.texture === frames[0] && anim.playing === false,
      gotoAndStop: (anim.gotoAndStop(2), anim.currentFrame === 2 && anim.texture === frames[2]),
      negativeWrap: (anim.gotoAndStop(-1), anim.currentFrame === 2),
      durations: (() => {
        const a2 = new P.extras.AnimatedSprite(frames.map((texture: any) => ({ texture, time: 100 })), false)

        a2.update(6) // 100ms → 帧 1
        const ok = a2.currentFrame === 1

        a2.destroy()

        return ok
      })(),
    }

    // ---- 自然 rAF：play 经 shared ticker 推进帧 ----
    anim.gotoAndStop(0)
    anim.animationSpeed = 1
    const seen = new Set<number>()

    anim.onFrameChange = (frame: number) => seen.add(frame)
    anim.play()
    await new Promise((resolve) => setTimeout(resolve, 300))
    const naturalRaf = {
      playing: anim.playing === true,
      advanced: seen.size >= 2, // 300ms ≈ 18 帧，3 帧循环应多次切换
      sharedStarted: P.ticker.shared.started === true,
    }

    anim.stop()
    const stopped = anim.playing === false && P.ticker.shared._head.next === null

    // ---- CanvasRenderer 实际绘制动画帧 ----
    // 旋转帧经 GroupD8 变换后带 4px 偏移（与原版一致），整幅采样计数
    const renderer = new P.CanvasRenderer(64, 48, { backgroundColor: 0x000000 })
    const stage = new P.Container()
    const drawAnim = new P.extras.AnimatedSprite(frames, false)

    drawAnim.gotoAndStop(0)
    stage.addChild(drawAnim)
    renderer.render(stage)
    const data = renderer.context.getImageData(0, 0, 64, 48).data
    let red = 0

    for (let i = 0; i < data.length; i += 4) {
      if (data[i] > 200 && data[i + 1] < 50) red++
    }
    drawAnim.gotoAndStop(1)
    renderer.render(stage)
    const data2 = renderer.context.getImageData(0, 0, 64, 48).data
    let green = 0

    for (let i = 0; i < data2.length; i += 4) {
      if (data2[i + 1] > 200 && data2[i] < 50) green++
    }
    const rendered = { redFrame: red >= 768, greenFrame: green >= 576 }

    drawAnim.destroy()
    anim.destroy()

    return { exportSurface, sharedProtected, tickerTiming, spritesheet, animBasics, naturalRaf, stopped, rendered }
  })

  expect(errors).toEqual([])
  expect(result.exportSurface).toEqual({
    tickerNs: true, shared: true, sharedAutoStart: true, spritesheet: true,
    batchSize: true, extrasAnimated: true, notTopLevel: true, updatePriority: true,
  })
  expect(result.sharedProtected).toBe(true)
  expect(result.tickerTiming).toEqual({ first: true, capped: true, scaled: true, fps: true })
  expect(result.spritesheet).toEqual({ count: true, rotated: true, trimmed: true, cached: true, resolution: true })
  expect(result.animBasics).toEqual({ isSprite: true, totalFrames: true, initial: true, gotoAndStop: true, negativeWrap: true, durations: true })
  expect(result.naturalRaf).toEqual({ playing: true, advanced: true, sharedStarted: true })
  expect(result.stopped).toBe(true)
  expect(result.rendered).toEqual({ redFrame: true, greenFrame: true })
})

/** 与原版共用的绘制脚本：图集帧动画场景经 CanvasRenderer 绘制后导出 PNG */
function drawAnimationScene(): string {
  const P = (window as unknown as Record<string, any>).PIXI
  const renderer = new P.CanvasRenderer(200, 120, { backgroundColor: 0x202020 })
  const stage = new P.Container()

  // 图集：3 帧（普通/旋转/裁剪）
  const atlas = document.createElement('canvas')

  atlas.width = 128
  atlas.height = 64
  const actx = atlas.getContext('2d')!

  actx.fillStyle = '#ff0000'
  actx.fillRect(0, 0, 32, 24)
  actx.fillStyle = '#00ff00'
  actx.fillRect(32, 0, 24, 32)
  actx.fillStyle = '#0000ff'
  actx.fillRect(64, 0, 20, 16)
  const baseTexture = P.Texture.fromCanvas(atlas).baseTexture
  const sheet = new P.Spritesheet(baseTexture, {
    frames: {
      'px-0': { frame: { x: 0, y: 0, w: 32, h: 24 }, sourceSize: { w: 32, h: 24 }, spriteSourceSize: { x: 0, y: 0, w: 32, h: 24 } },
      'px-1': { frame: { x: 32, y: 0, w: 24, h: 32 }, rotated: true, sourceSize: { w: 32, h: 24 }, spriteSourceSize: { x: 0, y: 0, w: 32, h: 24 } },
      'px-2': { frame: { x: 64, y: 0, w: 20, h: 16 }, trimmed: true, sourceSize: { w: 32, h: 24 }, spriteSourceSize: { x: 6, y: 4, w: 20, h: 16 } },
    },
    meta: { scale: '1' },
  })

  sheet.parse(() => {})

  // 三个 AnimatedSprite 分别停在不同帧（含旋转/裁剪帧）
  const frames = ['px-0', 'px-1', 'px-2'].map((id) => P.Texture.fromFrame(id))
  const a0 = new P.extras.AnimatedSprite(frames, false)
  const a1 = new P.extras.AnimatedSprite(frames, false)
  const a2 = new P.extras.AnimatedSprite(frames, false)

  a0.gotoAndStop(0)
  a1.gotoAndStop(1)
  a2.gotoAndStop(2)
  a0.position.set(8, 8)
  a1.position.set(56, 8)
  a2.position.set(104, 8)

  // durations 形式 + 缩放/锚点
  const a3 = new P.extras.AnimatedSprite(frames.map((texture: any) => ({ texture, time: 100 })), false)

  a3.gotoAndStop(2)
  a3.position.set(8, 56)
  a3.scale.set(1.5, 1.5)
  const a4 = new P.extras.AnimatedSprite(frames, false)

  a4.gotoAndStop(1)
  a4.anchor.set(0.5, 0.5)
  a4.position.set(104, 80)
  a4.tint = 0xff88ff

  stage.addChild(a0, a1, a2, a3, a4)
  renderer.render(stage)

  return renderer.view.toDataURL('image/png')
}

test('动画场景与原版 PIXI 逐像素一致', async ({ browser }) => {
  if (!fs.existsSync(originalPixi)) {
    test.skip(true, '缺少 RPG Maker MV 项目（CI 环境）')

    return
  }

  const drawScript = `<script>window.__animShot = (${drawAnimationScene.toString()})()</script>`

  // 兼容层夹具：harness + 绘制脚本
  const harness = fs.readFileSync(fixture, 'utf-8')
  const compatFixture = path.resolve(here, '../fixtures/harness-animation-compat.local.html')

  fs.writeFileSync(compatFixture, harness.replace('</body>', `${drawScript}\n</body>`))

  // 原版夹具：MV 项目自带 pixi.js + 相同绘制脚本
  const originalFixture = path.resolve(here, '../fixtures/harness-animation-original.local.html')

  fs.writeFileSync(originalFixture,
    `<!DOCTYPE html><html><head><meta charset="UTF-8"></head><body>` +
    `<script src="file://${originalPixi}"></script>${drawScript}</body></html>`)

  const shots: string[] = []

  for (const file of [compatFixture, originalFixture]) {
    const page = await browser.newPage()
    const errors: string[] = []

    page.on('pageerror', (e) => errors.push(String(e)))
    await page.goto(`file://${file}`)
    const shot = await page.evaluate(() => (window as unknown as { __animShot: string }).__animShot)

    expect(errors).toEqual([])
    expect(typeof shot).toBe('string')
    shots.push(shot)
    await page.close()
  }

  const decode = (dataUrl: string): PNG => PNG.sync.read(Buffer.from(dataUrl.split(',')[1], 'base64'))
  const a = decode(shots[0])
  const b = decode(shots[1])

  expect(a.width).toBe(b.width)
  expect(a.height).toBe(b.height)

  const diff = new PNG({ width: a.width, height: a.height })
  const diffPixels = pixelmatch(a.data, b.data, diff.data, a.width, a.height, { threshold: 0.1 })

  expect(diffPixels).toBe(0)
})