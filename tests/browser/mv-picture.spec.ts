/**
 * M10 检查点（一）：保留库契约 —— pixi-picture 自定义混合
 *
 * MV Sprite._isPicture 路径 → plugins.picture：
 * - OVERLAY：红底 + 蓝源 → 红（Cs=1 走 screen 分支）；
 * - HARD_LIGHT：红底 + 蓝源 → 蓝（Cb=1 走 screen 分支）；
 * - 首帧走 root readPixels 分支；_speedUpCustomBlendModes 的 setTimeout
 *   给 stage 挂 VoidFilter 后，次帧走离屏 copyTexSubImage2D 分支，两帧结果一致。
 * 依赖 RPG Maker MV 项目（本地，MV_PROJECT 可指定路径）；CI 无该项目时自动跳过。
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { expect, test } from '@playwright/test'
import { prepareMvFixture, resolveMvProject } from '../../scripts/lib/mv-project.mjs'

const here = path.resolve(fileURLToPath(new URL('.', import.meta.url)))
const mvRoot = resolveMvProject(path.resolve(here, '../../../Project1'))
const rpgCore = path.join(mvRoot, 'js/rpg_core.js')

test('MV WebGL：pixi-picture OVERLAY/HARD_LIGHT 逐像素', async ({ page }) => {
  if (!fs.existsSync(rpgCore)) {
    test.skip(true, '缺少 RPG Maker MV 项目（CI 环境）')

    return
  }

  const fixture = prepareMvFixture(path.resolve(here, '../fixtures/harness-mv.html'), mvRoot, 'mv-picture')

  const errors: string[] = []

  page.on('pageerror', (e) => errors.push(String(e)))
  await page.goto(`file://${fixture}`)

  const result = await page.evaluate(async () => {
    const w = window as unknown as Record<string, any>
    const sleep = (ms: number): Promise<void> => new Promise((r) => setTimeout(r, ms))

    w.Graphics.initialize(256, 256, 'webgl')

    const renderer = w.Graphics._renderer
    const gl = renderer.gl
    const OVERLAY = w.PIXI.BLEND_MODES.OVERLAY
    const HARD_LIGHT = w.PIXI.BLEND_MODES.HARD_LIGHT

    // 契约面：插件注册 + 混合着色器数组
    const contract = {
      tilemap: !!renderer.plugins.tilemap,
      picture: !!renderer.plugins.picture,
      overlayShaders: Array.isArray(renderer.plugins.picture.drawModes[OVERLAY]) && renderer.plugins.picture.drawModes[OVERLAY].length === 3,
      hardLightShaders: Array.isArray(renderer.plugins.picture.drawModes[HARD_LIGHT]) && renderer.plugins.picture.drawModes[HARD_LIGHT].length === 3,
    }

    // 红底 256x256
    const bgBitmap = new w.Bitmap(256, 256)

    bgBitmap.fillRect(0, 0, 256, 256, '#ff0000')

    const bg = new w.Sprite(bgBitmap)

    // 蓝源 64x64，置于 (96,96)，走 MV 图片路径
    const picBitmap = new w.Bitmap(64, 64)

    picBitmap.fillRect(0, 0, 64, 64, '#0000ff')

    const pic = new w.Sprite(picBitmap)

    pic.x = 96
    pic.y = 96
    pic._isPicture = true

    const stage = new w.PIXI.Container()

    stage.addChild(bg)
    stage.addChild(pic)

    const read = (): number[] => {
      const pixels = new Uint8Array(4)

      gl.readPixels(128, renderer.height - 128, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixels)

      return Array.from(pixels)
    }

    // MV Graphics.render 有跳帧逻辑（_skipCount），手动渲染前重置
    const render = (): void => {
      w.Graphics._skipCount = 0
      w.Graphics.render(stage)
    }

    // 首帧：root readPixels 分支
    pic.blendMode = OVERLAY
    render()
    const overlayRoot = read()

    pic.blendMode = HARD_LIGHT
    render()
    const hardLightRoot = read()

    // _speedUpCustomBlendModes 的 setTimeout 已给 stage 挂 VoidFilter
    await sleep(50)
    const stageFiltered = !!(stage._filters && stage._filters[0])

    // 次帧：离屏 copyTexSubImage2D 分支
    pic.blendMode = OVERLAY
    render()
    const overlayOffscreen = read()

    pic.blendMode = HARD_LIGHT
    render()
    const hardLightOffscreen = read()

    return { contract, overlayRoot, hardLightRoot, stageFiltered, overlayOffscreen, hardLightOffscreen }
  })

  expect(errors).toEqual([])
  expect(result.contract.tilemap).toBe(true)
  expect(result.contract.picture).toBe(true)
  expect(result.contract.overlayShaders).toBe(true)
  expect(result.contract.hardLightShaders).toBe(true)
  // OVERLAY：红底蓝源 → 红
  expect(result.overlayRoot).toEqual([255, 0, 0, 255])
  // HARD_LIGHT：红底蓝源 → 蓝
  expect(result.hardLightRoot).toEqual([0, 0, 255, 255])
  expect(result.stageFiltered).toBe(true)
  expect(result.overlayOffscreen).toEqual([255, 0, 0, 255])
  expect(result.hardLightOffscreen).toEqual([0, 0, 255, 255])
})