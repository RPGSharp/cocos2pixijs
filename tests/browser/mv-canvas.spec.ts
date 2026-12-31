/**
 * M6 检查点：MV canvas 模式加载契约 + 渲染
 *
 * 加载 cocos2d.js → cocos2pixi.js → pixi-tilemap.js → pixi-picture.js → rpg_core.js，
 * 验证零加载错误（registerPlugin/VoidFilter/PictureTilingSprite 继承/glCore 静态量），
 * 并以 MV Bitmap/Sprite/Graphics 渲染一帧红色矩形。
 *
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

test('MV canvas：加载契约 + 渲染一帧', async ({ page }) => {
  if (!fs.existsSync(rpgCore)) {
    test.skip(true, '缺少 RPG Maker MV 项目（CI 环境）')

    return
  }

  const fixture = prepareMvFixture(path.resolve(here, '../fixtures/harness-mv.html'), mvRoot, 'mv-canvas')

  const errors: string[] = []

  page.on('pageerror', (e) => errors.push(String(e)))
  await page.goto(`file://${fixture}`)

  const result = await page.evaluate(() => {
    const w = window as unknown as Record<string, any>

    // MV Graphics 初始化（canvas 模式）
    w.Graphics.initialize(816, 624, 'canvas')

    const bitmap = new w.Bitmap(64, 64)

    bitmap.fillRect(0, 0, 64, 64, '#ff0000')

    const sprite = new w.Sprite(bitmap)
    const stage = new w.PIXI.Container()

    stage.addChild(sprite)
    w.Graphics.render(stage)

    const ctx = w.Graphics._canvas.getContext('2d')
    const data = ctx.getImageData(1, 1, 1, 1).data

    return {
      rendererType: w.Graphics._renderer.type,
      isWebGL: w.Graphics.isWebGL(),
      hasTilemapPlugin: !!w.Graphics._renderer.plugins.tilemap,
      hasPicturePlugin: !!w.Graphics._renderer.plugins.picture,
      hasSpritePlugin: !!w.Graphics._renderer.plugins.sprite,
      hasGraphicsPlugin: !!w.Graphics._renderer.plugins.graphics,
      red: data[0] === 255 && data[1] === 0 && data[2] === 0,
      pictureTilingSprite: typeof w.PIXI.extras.PictureTilingSprite === 'function',
      voidFilter: typeof w.PIXI.filters.VoidFilter === 'function',
    }
  })

  expect(errors).toEqual([])
  expect(result.isWebGL).toBe(false)
  expect(result.hasTilemapPlugin).toBe(true)
  expect(result.hasPicturePlugin).toBe(true)
  expect(result.hasSpritePlugin).toBe(true)
  expect(result.hasGraphicsPlugin).toBe(true)
  expect(result.pictureTilingSprite).toBe(true)
  expect(result.voidFilter).toBe(true)
  expect(result.red).toBe(true)
})