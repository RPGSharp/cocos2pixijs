/**
 * P1-3 浏览器测试：滤镜全集（Blur/BlurX/BlurY/FXAA/Noise/Displacement）
 *
 * 1. 导出面 + WebGL 渲染断言（CI 可运行，夹具 harness.html）；
 * 2. 与原版 PIXI 的滤镜场景逐像素对比（依赖 RPG Maker MV 项目自带的 pixi.js，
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

test('滤镜模块：导出面 / WebGL 模糊扩散 / 噪点确定性 / 位移中性图', async ({ page }) => {
  const errors: string[] = []

  page.on('pageerror', (e) => errors.push(String(e)))
  await page.goto(`file://${fixture}`)

  const result = await page.evaluate(() => {
    const w = window as unknown as Record<string, any>
    const P = w.PIXI

    // 导出面：恰好 8 成员（AlphaFilter 不存在于 v4.5.4）
    const keys = Object.keys(P.filters).sort()
    const surface = {
      keys,
      noAlpha: P.filters.AlphaFilter === undefined,
      noFilter: P.filters.Filter === undefined,
      topLevelFilter: typeof P.Filter === 'function',
    }

    const renderer = new P.WebGLRenderer(160, 96, { backgroundColor: 0x000000, preserveDrawingBuffer: true })
    const gl = renderer.gl
    const stage = new P.Container()

    const read = (x: number, y: number): number[] => {
      const pixels = new Uint8Array(4)

      gl.readPixels(x, renderer.height - y, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixels)

      return Array.from(pixels)
    }

    // 红色实心方块纹理（透明底）
    const makeSquare = (): any => {
      const canvas = document.createElement('canvas')

      canvas.width = 32
      canvas.height = 32
      const ctx = canvas.getContext('2d')!

      ctx.fillStyle = '#ff0000'
      ctx.fillRect(0, 0, 32, 32)

      return P.Texture.fromCanvas(canvas)
    }

    // 1) BlurFilter：边缘外扩（原方块右边界 x=48，padding=8 后 x=51 应有红色分量）
    const blurSprite = new P.Sprite(makeSquare())

    blurSprite.position.set(16, 16)
    blurSprite.filters = [new P.filters.BlurFilter(4, 2)]
    stage.addChild(blurSprite)

    // 2) NoiseFilter：固定 seed 两次渲染逐像素一致，且与无噪点不同
    const noiseSprite = new P.Sprite(makeSquare())

    noiseSprite.position.set(96, 16)
    noiseSprite.filters = [new P.filters.NoiseFilter(0.5, 0.3)]
    stage.addChild(noiseSprite)

    renderer.render(stage)

    const blurEdge = read(51, 32)
    const blurCenter = read(32, 32)
    const noiseA = read(112, 32)

    renderer.render(stage)

    const noiseB = read(112, 32)

    // 3) DisplacementFilter：中性灰贴图（128,128,128 → map-0.5=0）不改变画面
    const neutralCanvas = document.createElement('canvas')

    neutralCanvas.width = 64
    neutralCanvas.height = 64
    const nctx = neutralCanvas.getContext('2d')!

    nctx.fillStyle = '#808080'
    nctx.fillRect(0, 0, 64, 64)

    const mapSprite = new P.Sprite(P.Texture.fromCanvas(neutralCanvas))

    stage.addChild(mapSprite)

    const dispSprite = new P.Sprite(makeSquare())

    dispSprite.position.set(16, 56)
    dispSprite.filters = [new P.filters.DisplacementFilter(mapSprite, 10)]
    stage.addChild(dispSprite)

    const dispPlain = new P.Sprite(makeSquare())

    dispPlain.position.set(96, 56)
    stage.addChild(dispPlain)

    renderer.render(stage)

    const dispCenter = read(32, 72)
    const plainCenter = read(112, 72)

    // 4) FXAAFilter：仅结构断言。原版 FXAA 的 filterArea 在顶点（highp）/
    //    片元（mediump）间精度不一致，严格驱动（SwiftShader）拒绝链接——
    //    原版 PIXI 同样失败（已对照验证），故不做渲染断言。
    const fxaaStructural = typeof P.filters.FXAAFilter === 'function' && new P.filters.FXAAFilter() instanceof P.Filter

    return {
      surface,
      blur: { edgeSpread: blurEdge[0] > 0, centerRed: blurCenter[0] > 200 },
      noise: { deterministic: JSON.stringify(noiseA) === JSON.stringify(noiseB), changed: noiseA[0] !== 255 || noiseA[1] !== 0 },
      displacement: { neutralSame: JSON.stringify(dispCenter) === JSON.stringify(plainCenter), mapHidden: mapSprite.renderable === false },
      fxaaStructural,
      filterDataNull: renderer.filterManager.filterData === null,
    }
  })

  expect(errors).toEqual([])
  expect(result.surface.keys).toEqual([
    'BlurFilter',
    'BlurXFilter',
    'BlurYFilter',
    'ColorMatrixFilter',
    'DisplacementFilter',
    'FXAAFilter',
    'NoiseFilter',
    'VoidFilter',
  ])
  expect(result.surface.noAlpha).toBe(true)
  expect(result.surface.noFilter).toBe(true)
  expect(result.surface.topLevelFilter).toBe(true)
  expect(result.blur).toEqual({ edgeSpread: true, centerRed: true })
  expect(result.noise.deterministic).toBe(true)
  expect(result.noise.changed).toBe(true)
  expect(result.displacement).toEqual({ neutralSame: true, mapHidden: true })
  expect(result.fxaaStructural).toBe(true)
  expect(result.filterDataNull).toBe(true)
})

/**
 * 与原版共用的绘制脚本：五滤镜场景经 WebGLRenderer 绘制后导出 PNG。
 * FXAA 不参与渲染对照：其 filterArea 顶点/片元精度不一致，严格驱动下
 * 原版与兼容层同样链接失败（见调试记录 quirks）。
 */
function drawFilterScene(): string {
  const P = (window as unknown as Record<string, any>).PIXI
  const renderer = new P.WebGLRenderer(256, 128, { backgroundColor: 0x202020, preserveDrawingBuffer: true })
  const stage = new P.Container()

  // 锐利图案纹理：左半红右半蓝 + 白色对角条（供模糊/FXAA 产生可见差异）
  const makePattern = (): any => {
    const canvas = document.createElement('canvas')

    canvas.width = 48
    canvas.height = 48
    const ctx = canvas.getContext('2d')!

    ctx.fillStyle = '#ff0000'
    ctx.fillRect(0, 0, 24, 48)
    ctx.fillStyle = '#0000ff'
    ctx.fillRect(24, 0, 24, 48)
    ctx.strokeStyle = '#ffffff'
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.moveTo(0, 48)
    ctx.lineTo(48, 0)
    ctx.stroke()

    return P.Texture.fromCanvas(canvas)
  }

  const place = (x: number, y: number, filter: any): any => {
    const sprite = new P.Sprite(makePattern())

    sprite.position.set(x, y)
    sprite.filters = [filter]
    stage.addChild(sprite)

    return sprite
  }

  place(8, 8, new P.filters.BlurFilter(4, 2))
  place(72, 8, new P.filters.BlurXFilter(6, 1))
  place(136, 8, new P.filters.BlurYFilter(6, 1))
  place(8, 72, new P.filters.NoiseFilter(0.4, 0.25))

  // 位移贴图：水平渐变（r 通道 0→255），贴图精灵加入场景但被滤镜置 renderable=false
  const mapCanvas = document.createElement('canvas')

  mapCanvas.width = 64
  mapCanvas.height = 64
  const mctx = mapCanvas.getContext('2d')!
  const grad = mctx.createLinearGradient(0, 0, 64, 0)

  grad.addColorStop(0, '#008080')
  grad.addColorStop(1, '#ff8080')
  mctx.fillStyle = grad
  mctx.fillRect(0, 0, 64, 64)

  const mapSprite = new P.Sprite(P.Texture.fromCanvas(mapCanvas))

  stage.addChild(mapSprite)
  place(72, 72, new P.filters.DisplacementFilter(mapSprite, 10))

  renderer.render(stage)

  return renderer.view.toDataURL('image/png')
}

test('滤镜场景与原版 PIXI 逐像素一致', async ({ browser }) => {
  if (!fs.existsSync(originalPixi)) {
    test.skip(true, '缺少 RPG Maker MV 项目（CI 环境）')

    return
  }

  const drawScript = `<script>window.__filterShot = (${drawFilterScene.toString()})()</script>`

  // 兼容层夹具：harness + 绘制脚本
  const harness = fs.readFileSync(fixture, 'utf-8')
  const compatFixture = path.resolve(here, '../fixtures/harness-filters-compat.local.html')

  fs.writeFileSync(compatFixture, harness.replace('</body>', `${drawScript}\n</body>`))

  // 原版夹具：MV 项目自带 pixi.js + 相同绘制脚本
  const originalFixture = path.resolve(here, '../fixtures/harness-filters-original.local.html')

  fs.writeFileSync(originalFixture,
    `<!DOCTYPE html><html><head><meta charset="UTF-8"></head><body>` +
    `<script src="file://${originalPixi}"></script>${drawScript}</body></html>`)

  const shots: string[] = []

  for (const file of [compatFixture, originalFixture]) {
    const page = await browser.newPage()
    const errors: string[] = []

    page.on('pageerror', (e) => errors.push(String(e)))
    await page.goto(`file://${file}`)
    const shot = await page.evaluate(() => (window as unknown as { __filterShot: string }).__filterShot)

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