/**
 * P1-1 浏览器测试：TextMetrics / Text / BitmapText
 *
 * 1. 结构 + 渲染断言（CI 可运行，夹具 harness.html）；
 * 2. 与原版 PIXI 的 Text 渲染逐像素对比（依赖 RPG Maker MV 项目自带的 pixi.js，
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

test('文本模块：测量 / 渲染 / 位图字体 / 导出面', async ({ page }) => {
  const errors: string[] = []

  page.on('pageerror', (e) => errors.push(String(e)))
  await page.goto(`file://${fixture}`)

  const result = await page.evaluate(() => {
    const w = window as unknown as Record<string, any>
    const P = w.PIXI

    // ---- 导出面（v4.5.4：BitmapText 仅在 extras） ----
    const exportSurface = {
      text: typeof P.Text === 'function',
      textStyle: typeof P.TextStyle === 'function',
      textMetrics: typeof P.TextMetrics === 'function',
      extrasBitmapText: typeof P.extras.BitmapText === 'function',
      notTopLevel: !('BitmapText' in P),
    }

    // ---- TextMetrics.measureFont：像素扫描 + 缓存 ----
    const font = 'normal normal normal 26px "Arial"'
    const fp = P.TextMetrics.measureFont(font)
    const fp2 = P.TextMetrics.measureFont(font)
    const measureFont = {
      ascent: fp.ascent > 0,
      descent: fp.descent > 0,
      fontSize: fp.fontSize === fp.ascent + fp.descent,
      cached: fp === fp2,
    }

    // ---- measureText：letterSpacing / leading / dropShadow ----
    const base = new P.TextStyle({ fontFamily: 'Arial', fontSize: 26, fill: 'white' })
    const m0 = P.TextMetrics.measureText('AAAA', base)
    const spaced = base.clone()

    spaced.letterSpacing = 5
    const m1 = P.TextMetrics.measureText('AAAA', spaced)

    const twoLines = base.clone()

    twoLines.lineHeight = 100
    twoLines.leading = 4
    const m2 = P.TextMetrics.measureText('a\nb', twoLines)

    const shadowed = base.clone()

    shadowed.dropShadow = true
    shadowed.dropShadowDistance = 5
    const m3 = P.TextMetrics.measureText('AAAA', shadowed)
    const measureText = {
      letterSpacing: Math.round(m1.width - m0.width) === 15,
      leadingLineHeight: m2.lineHeight === 104,
      leadingHeight: m2.height === 204,
      lines: m2.lines.length === 2,
      shadowWidth: m3.width === m0.width + 5,
      shadowHeight: m3.height === m0.height + 5,
    }

    // ---- wordWrap ----
    const wrapStyle = new P.TextStyle({ fontFamily: 'Arial', fontSize: 26, wordWrap: true, wordWrapWidth: 100 })
    const wrapped = P.TextMetrics.measureText('Hello world this is a wrap test', wrapStyle)
    const wordWrap = {
      multiLine: wrapped.lines.length > 1,
      direct: P.TextMetrics.wordWrap('aaa bbb ccc ddd', wrapStyle).includes('\n'),
    }

    // ---- Text：updateText / 纹理同步 / setter 语义 ----
    const text = new P.Text('Hello MV', { fontFamily: 'Arial', fontSize: 28, fill: '#ffffff', stroke: '#000000', strokeThickness: 2 })

    text.updateText()
    const textBasics = {
      canvas: text.canvas.width > 0 && text.canvas.height > 0,
      loaded: text._texture.baseTexture.hasLoaded === true,
      size: Math.abs(text.width - text._texture.orig.width) < 1e-6 && text.width > 0,
      trimOffset: text._texture.trim.x === 0 && text._texture.trim.y === 0,
      emptyToSpace: (text.text = '', text.text === ' '),
      styleDirty: (text.style.fontSize = 40, text.dirty === true),
      gradient: (text.style = { fill: ['#ff0000', '#0000ff'] }, text.updateText(), text._generateFillStyle(text.style, ['AB']) instanceof w.CanvasGradient),
    }

    // ---- CanvasRenderer 实际绘制 ----
    const renderer = new P.CanvasRenderer(200, 80, { backgroundColor: 0x000000 })
    const stage = new P.Container()
    const drawText = new P.Text('MV', { fontFamily: 'Arial', fontSize: 40, fill: 'white' })

    stage.addChild(drawText)
    renderer.render(stage)
    const data = renderer.context.getImageData(0, 0, 200, 80).data
    let bright = 0

    for (let i = 0; i < data.length; i += 4) {
      if (data[i] > 200) bright++
    }
    const rendered = bright > 50

    // ---- BitmapText：registerFont + 排版 ----
    const atlas = document.createElement('canvas')

    atlas.width = 64
    atlas.height = 32
    const actx = atlas.getContext('2d')!

    actx.fillStyle = '#ffffff'
    actx.fillRect(0, 0, 16, 24)
    actx.fillRect(16, 0, 16, 24)
    const atlasTexture = P.Texture.fromCanvas(atlas)
    const xml = new DOMParser().parseFromString(
      '<font><info face="TestFont" size="24"/><common lineHeight="24"/>' +
      '<chars count="2">' +
      '<char id="65" x="0" y="0" width="16" height="24" xoffset="0" yoffset="0" xadvance="16"/>' +
      '<char id="66" x="16" y="0" width="16" height="24" xoffset="0" yoffset="0" xadvance="16"/>' +
      '</chars><kernings count="1"><kerning first="65" second="66" amount="-2"/></kernings></font>',
      'text/xml',
    )
    const fontData = P.extras.BitmapText.registerFont(xml, atlasTexture)
    const bt = new P.extras.BitmapText('AB', { font: { name: 'TestFont', size: 24 } })
    const bitmapText = {
      registered: fontData.font === 'TestFont' && !!fontData.chars[65].texture,
      kerning: fontData.chars[66].kerning[65] === -2,
      glyphs: bt.children.length === 2,
      kerningLayout: bt.children[1].position.x === 14,
      textWidth: bt.textWidth === 30,
      textHeight: bt.textHeight === 24,
      shrink: (bt.text = 'A', bt.textWidth === 16 && bt.children.length === 1),
      stringFont: (() => {
        const b2 = new P.extras.BitmapText('A', { font: '24 TestFont' })

        return b2.font.name === 'TestFont' && b2.font.size === 24
      })(),
      nameOnlyFont: (() => {
        const b3 = new P.extras.BitmapText('A', { font: 'TestFont' })

        return b3.font.size === 24
      })(),
      anchor: (bt.anchor.set(0.5, 0.5), bt.dirty === true || bt.textWidth === 16),
    }

    return { exportSurface, measureFont, measureText, wordWrap, textBasics, rendered, bitmapText }
  })

  expect(errors).toEqual([])
  expect(result.exportSurface).toEqual({ text: true, textStyle: true, textMetrics: true, extrasBitmapText: true, notTopLevel: true })
  expect(result.measureFont).toEqual({ ascent: true, descent: true, fontSize: true, cached: true })
  expect(result.measureText).toEqual({ letterSpacing: true, leadingLineHeight: true, leadingHeight: true, lines: true, shadowWidth: true, shadowHeight: true })
  expect(result.wordWrap).toEqual({ multiLine: true, direct: true })
  expect(result.textBasics).toEqual({ canvas: true, loaded: true, size: true, trimOffset: true, emptyToSpace: true, styleDirty: true, gradient: true })
  expect(result.rendered).toBe(true)
  expect(result.bitmapText).toEqual({
    registered: true, kerning: true, glyphs: true, kerningLayout: true,
    textWidth: true, textHeight: true, shrink: true, stringFont: true, nameOnlyFont: true, anchor: true,
  })
})

/** 与原版共用的绘制脚本：同一组 Text 样式经 CanvasRenderer 绘制后导出 PNG */
function drawTextScene(): string {
  const P = (window as unknown as Record<string, any>).PIXI
  const renderer = new P.CanvasRenderer(320, 200, { backgroundColor: 0x101010 })
  const stage = new P.Container()

  const t1 = new P.Text('Hello MV 123', { fontFamily: 'Arial', fontSize: 28, fill: 'white' })

  t1.position.set(8, 4)
  const t2 = new P.Text('Stroke', { fontFamily: 'Arial', fontSize: 24, fill: '#ffcc00', stroke: '#000000', strokeThickness: 3 })

  t2.position.set(8, 44)
  const t3 = new P.Text('Gradient', { fontFamily: 'Arial', fontSize: 24, fill: ['#ff0000', '#00ff00', '#0000ff'] })

  t3.position.set(8, 84)
  const t4 = new P.Text('Shadow', { fontFamily: 'Arial', fontSize: 24, fill: 'white', dropShadow: true, dropShadowColor: '#000000', dropShadowDistance: 3, dropShadowAngle: Math.PI / 6 })

  t4.position.set(8, 124)
  const t5 = new P.Text('Spacing', { fontFamily: 'Arial', fontSize: 20, fill: 'white', letterSpacing: 4 })

  t5.position.set(160, 44)
  const t6 = new P.Text('line one\nline two', { fontFamily: 'Arial', fontSize: 18, fill: 'white', align: 'center', lineHeight: 24 })

  t6.position.set(160, 84)
  const t7 = new P.Text('wrap this long line', { fontFamily: 'Arial', fontSize: 16, fill: 'white', wordWrap: true, wordWrapWidth: 120 })

  t7.position.set(160, 140)
  stage.addChild(t1, t2, t3, t4, t5, t6, t7)
  renderer.render(stage)

  return renderer.view.toDataURL('image/png')
}

test('Text 渲染与原版 PIXI 逐像素一致', async ({ browser }) => {
  if (!fs.existsSync(originalPixi)) {
    test.skip(true, '缺少 RPG Maker MV 项目（CI 环境）')

    return
  }

  const drawScript = `<script>window.__textShot = (${drawTextScene.toString()})()</script>`

  // 兼容层夹具：harness + 绘制脚本
  const harness = fs.readFileSync(fixture, 'utf-8')
  const compatFixture = path.resolve(here, '../fixtures/harness-text-compat.local.html')

  fs.writeFileSync(compatFixture, harness.replace('</body>', `${drawScript}\n</body>`))

  // 原版夹具：MV 项目自带 pixi.js + 相同绘制脚本
  const originalFixture = path.resolve(here, '../fixtures/harness-text-original.local.html')

  fs.writeFileSync(originalFixture,
    `<!DOCTYPE html><html><head><meta charset="UTF-8"></head><body>` +
    `<script src="file://${originalPixi}"></script>${drawScript}</body></html>`)

  const shots: string[] = []

  for (const file of [compatFixture, originalFixture]) {
    const page = await browser.newPage()
    const errors: string[] = []

    page.on('pageerror', (e) => errors.push(String(e)))
    await page.goto(`file://${file}`)
    const shot = await page.evaluate(() => (window as unknown as { __textShot: string }).__textShot)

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