/**
 * M9 检查点：MV WebGL 滤镜/遮罩管线
 *
 * 1. WindowLayer.renderWebGL：VoidFilter pushFilter/popFilter + scissor 遮罩，
 *    窗口内容红色、窗口外背景黑色（无错位）；
 * 2. ToneFilter（继承 ColorMatrixFilter）adjustTone 色调链路 + toBGR 通道交换。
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
const harness = path.resolve(here, '../fixtures/harness-mv.html')

test('MV WebGL：WindowLayer 滤镜 + scissor 遮罩', async ({ page }) => {
  if (!fs.existsSync(rpgCore)) {
    test.skip(true, '缺少 RPG Maker MV 项目（CI 环境）')

    return
  }

  const fixture = prepareMvFixture(harness, mvRoot, 'mv-filter-window')

  const errors: string[] = []

  page.on('pageerror', (e) => errors.push(String(e)))
  await page.goto(`file://${fixture}`)

  const result = await page.evaluate(() => {
    const w = window as unknown as Record<string, any>

    w.Graphics.initialize(816, 624, 'webgl')

    const renderer = w.Graphics._renderer
    const gl = renderer.gl

    const stage = new w.PIXI.Container()
    const layer = new w.WindowLayer()

    layer.move(0, 0, 816, 624)
    stage.addChild(layer)

    // 窗口内容：200x150 红色位图
    const bitmap = new w.Bitmap(200, 150)

    bitmap.fillRect(0, 0, 200, 150, '#ff0000')

    const content = new w.Sprite(bitmap)

    // 模拟 MV Window（_isWindow/openness/width/height），
    // 走 Container.renderWebGL 正常绘制子精灵
    const win = new w.PIXI.Container()

    win._isWindow = true
    win.openness = 255
    win.x = 100
    win.y = 80
    Object.defineProperty(win, 'width', { value: 200, writable: true, configurable: true })
    Object.defineProperty(win, 'height', { value: 150, writable: true, configurable: true })
    win.addChild(content)
    layer.addChild(win)

    w.Graphics.render(stage)

    const read = (x: number, y: number): number[] => {
      const pixels = new Uint8Array(4)

      // WebGL 原点左下：屏幕 y → GL height - y
      gl.readPixels(x, renderer.height - y, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixels)

      return Array.from(pixels)
    }

    return {
      isWebGL: w.Graphics.isWebGL(),
      // 窗口内部（屏幕 150,100）应为红色
      inside: read(150, 100),
      // 窗口外部（屏幕 400,400）应为背景黑
      outside: read(400, 400),
      // 滤镜栈应完全弹出
      filterDataNull: renderer.filterManager.filterData === null,
      scissorOff: renderer.maskManager.scissor === false,
    }
  })

  expect(errors).toEqual([])
  expect(result.isWebGL).toBe(true)
  expect(result.inside).toEqual([255, 0, 0, 255])
  expect(result.outside).toEqual([0, 0, 0, 255])
  expect(result.filterDataNull).toBe(true)
  expect(result.scissorOff).toBe(true)
})

test('MV WebGL：ToneFilter 色调 + ColorMatrixFilter toBGR', async ({ page }) => {
  if (!fs.existsSync(rpgCore)) {
    test.skip(true, '缺少 RPG Maker MV 项目（CI 环境）')

    return
  }

  const fixture = prepareMvFixture(harness, mvRoot, 'mv-filter-tone')

  const errors: string[] = []

  page.on('pageerror', (e) => errors.push(String(e)))
  await page.goto(`file://${fixture}`)

  const result = await page.evaluate(() => {
    const w = window as unknown as Record<string, any>

    w.Graphics.initialize(816, 624, 'webgl')

    const renderer = w.Graphics._renderer
    const gl = renderer.gl
    const stage = new w.PIXI.Container()

    // 灰色精灵 + ToneFilter.adjustTone(255,0,0)：
    // 128/255 + 1 → 钳制 255；g/b 保持 128
    const grayBitmap = new w.Bitmap(64, 64)

    grayBitmap.fillRect(0, 0, 64, 64, '#808080')

    const graySprite = new w.Sprite(grayBitmap)

    graySprite.x = 10
    graySprite.y = 10

    const tone = new w.ToneFilter()

    tone.adjustTone(255, 0, 0)
    graySprite.filters = [tone]
    stage.addChild(graySprite)

    // 红色精灵 + toBGR：红 → 蓝
    const redBitmap = new w.Bitmap(64, 64)

    redBitmap.fillRect(0, 0, 64, 64, '#ff0000')

    const redSprite = new w.Sprite(redBitmap)

    redSprite.x = 100
    redSprite.y = 10

    const cm = new w.PIXI.filters.ColorMatrixFilter()

    cm.toBGR()
    redSprite.filters = [cm]
    stage.addChild(redSprite)

    w.Graphics.render(stage)

    const read = (x: number, y: number): number[] => {
      const pixels = new Uint8Array(4)

      gl.readPixels(x, renderer.height - y, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixels)

      return Array.from(pixels)
    }

    return {
      toneIsColorMatrix: tone instanceof w.PIXI.filters.ColorMatrixFilter,
      toned: read(20, 20),
      bgr: read(110, 20),
      filterDataNull: renderer.filterManager.filterData === null,
    }
  })

  expect(errors).toEqual([])
  expect(result.toneIsColorMatrix).toBe(true)
  expect(result.toned).toEqual([255, 128, 128, 255])
  expect(result.bgr).toEqual([0, 0, 255, 255])
  expect(result.filterDataNull).toBe(true)
})