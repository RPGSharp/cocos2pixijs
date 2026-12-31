import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { expect, test } from '@playwright/test'

const fixture = path.resolve(fileURLToPath(new URL('.', import.meta.url)), '../fixtures/harness.html')

test('双全局：window.PIXI 与 window.cocos2pixi', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(String(e)))
  await page.goto(`file://${fixture}`)

  const result = await page.evaluate(() => {
    const w = window as unknown as Record<string, any>
    let pixiWritable = false
    try {
      w.PIXI.dontSayHello = true
      pixiWritable = w.PIXI.dontSayHello === true
    } catch {
      pixiWritable = false
    }
    return {
      hasPIXI: typeof w.PIXI === 'object' && w.PIXI !== null,
      hasExt: typeof w.cocos2pixi === 'object' && w.cocos2pixi !== null,
      pixiVersion: w.PIXI?.VERSION,
      extVersion: w.cocos2pixi?.version,
      flipY: w.cocos2pixi?.flipY?.(100, 624),
      pixiWritable,
      // 扩展不得污染 PIXI 命名空间
      noExtInPIXI: !('flipY' in (w.PIXI ?? {})) && !('version' in (w.PIXI ?? {})),
    }
  })

  expect(errors).toEqual([])
  expect(result.hasPIXI).toBe(true)
  expect(result.hasExt).toBe(true)
  expect(result.pixiVersion).toBe('4.5.4')
  expect(result.extVersion).toBe('0.1.0')
  expect(result.flipY).toBe(524)
  expect(result.pixiWritable).toBe(true)
  expect(result.noExtInPIXI).toBe(true)
})