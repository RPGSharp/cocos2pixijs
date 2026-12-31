/**
 * M8 检查点：MV WebGL 渲染（精灵批处理 + extract）
 *
 * 加载保留库 + rpg_core，WebGL 模式渲染红色矩形并 readPixels 验证。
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

test('MV WebGL：渲染一帧 + extract', async ({ page }) => {
  if (!fs.existsSync(rpgCore)) {
    test.skip(true, '缺少 RPG Maker MV 项目（CI 环境）')

    return
  }

  const fixture = prepareMvFixture(path.resolve(here, '../fixtures/harness-mv.html'), mvRoot, 'mv-webgl')

  const errors: string[] = []

  page.on('pageerror', (e) => errors.push(String(e)))
  await page.goto(`file://${fixture}`)

  const result = await page.evaluate(() => {
    const w = window as unknown as Record<string, any>

    w.Graphics.initialize(816, 624, 'webgl')

    const bitmap = new w.Bitmap(64, 64)

    bitmap.fillRect(0, 0, 64, 64, '#ff0000')

    const sprite = new w.Sprite(bitmap)
    const stage = new w.PIXI.Container()

    stage.addChild(sprite)
    w.Graphics.render(stage)

    const renderer = w.Graphics._renderer
    const gl = renderer.gl
    const pixels = new Uint8Array(4)

    // 读取 (1,1) 像素（WebGL 原点在左下，sprite 在左上 → 读 y=height-2）
    gl.readPixels(1, renderer.height - 2, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixels)

    // extract.canvas（Bitmap.snap 依赖）
    const rt = w.PIXI.RenderTexture.create(64, 64)

    w.Graphics._renderer.render(stage, rt)
    const extracted = renderer.extract.canvas(rt)
    const ectx = extracted.getContext('2d')
    const edata = ectx.getImageData(1, 1, 1, 1).data

    return {
      isWebGL: w.Graphics.isWebGL(),
      hasSpritePlugin: !!renderer.plugins.sprite,
      hasGraphicsPlugin: !!renderer.plugins.graphics,
      hasTilingPlugin: !!renderer.plugins.tilingSprite,
      hasExtractPlugin: !!renderer.plugins.extract,
      red: pixels[0] === 255 && pixels[1] === 0 && pixels[2] === 0,
      extractedRed: edata[0] === 255 && edata[1] === 0 && edata[2] === 0,
    }
  })

  expect(errors).toEqual([])
  expect(result.isWebGL).toBe(true)
  expect(result.hasSpritePlugin).toBe(true)
  expect(result.hasGraphicsPlugin).toBe(true)
  expect(result.hasTilingPlugin).toBe(true)
  expect(result.hasExtractPlugin).toBe(true)
  expect(result.red).toBe(true)
  expect(result.extractedRed).toBe(true)
})