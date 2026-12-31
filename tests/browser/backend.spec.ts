/**
 * M4 后端 spike 浏览器测试（风险闸门）
 *
 * 验证：
 * 1. Canvas：cc 最小初始化（无主循环）+ drawSprite 与 PIXI 语义参考逐像素一致；
 *    含临时 canvas 切换（模拟 MV WindowLayer 替换 renderer.context）。
 * 2. WebGL：attachWebGL 共享上下文 + compileProgram/uploadTexture/createRenderTarget 句柄可用。
 */
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { expect, test } from '@playwright/test'

const fixture = path.resolve(fileURLToPath(new URL('.', import.meta.url)), '../fixtures/harness-backend.html')

test('Canvas 后端：drawSprite 与 PIXI 语义逐像素一致', async ({ page }) => {
  const errors: string[] = []

  page.on('pageerror', (e) => errors.push(String(e)))
  await page.goto(`file://${fixture}`)

  const result = await page.evaluate(() => {
    const w = window as unknown as Record<string, any>
    const backend = w.cocos2pixi.getBackend()

    // 源纹理：32x32，左半红右半蓝，中心绿点
    const src = document.createElement('canvas')

    src.width = 32
    src.height = 32
    const sctx = src.getContext('2d')!

    sctx.fillStyle = '#ff0000'
    sctx.fillRect(0, 0, 16, 32)
    sctx.fillStyle = '#0000ff'
    sctx.fillRect(16, 0, 16, 32)
    sctx.fillStyle = '#00ff00'
    sctx.fillRect(12, 12, 8, 8)

    const view = document.createElement('canvas')

    view.width = 100
    view.height = 80
    backend.initCanvas(view)

    const wt = { a: 1, b: 0, c: 0, d: 1, tx: 20, ty: 10 }
    const state = {
      source: src,
      frameX: 0,
      frameY: 0,
      frameWidth: 32,
      frameHeight: 32,
      baseResolution: 1,
      worldTransform: wt,
      dx: -8,
      dy: -8,
      resolution: 1,
      alpha: 1,
      blendMode: 'source-over',
      roundPixels: false,
    }

    // 后端绘制
    backend.drawSprite(view.getContext('2d')!, state)

    // PIXI 语义参考绘制
    const ref = document.createElement('canvas')

    ref.width = 100
    ref.height = 80
    const rctx = ref.getContext('2d')!

    rctx.setTransform(wt.a, wt.b, wt.c, wt.d, wt.tx, wt.ty)
    rctx.globalAlpha = 1
    rctx.drawImage(src, 0, 0, 32, 32, -8, -8, 32, 32)

    const a = view.getContext('2d')!.getImageData(0, 0, 100, 80).data
    const b = rctx.getImageData(0, 0, 100, 80).data
    let diff = 0

    for (let i = 0; i < a.length; i++) {
      if (a[i] !== b[i]) diff++
    }

    // 临时 canvas 切换（模拟 WindowLayer）：不同尺寸的第二个 context
    const temp = document.createElement('canvas')

    temp.width = 60
    temp.height = 50
    const tctx = temp.getContext('2d')!

    backend.drawSprite(tctx, { ...state, worldTransform: { a: 1, b: 0, c: 0, d: 1, tx: 5, ty: 5 }, dx: 0, dy: 0 })

    const ref2 = document.createElement('canvas')

    ref2.width = 60
    ref2.height = 50
    const r2 = ref2.getContext('2d')!

    r2.setTransform(1, 0, 0, 1, 5, 5)
    r2.drawImage(src, 0, 0, 32, 32, 0, 0, 32, 32)

    const c = tctx.getImageData(0, 0, 60, 50).data
    const d = r2.getImageData(0, 0, 60, 50).data
    let diff2 = 0

    for (let i = 0; i < c.length; i++) {
      if (c[i] !== d[i]) diff2++
    }

    // 缩放 + alpha + resolution 情形
    const view3 = document.createElement('canvas')

    view3.width = 100
    view3.height = 80
    const ctx3 = view3.getContext('2d')!
    const wt3 = { a: 1.5, b: 0.3, c: -0.2, d: 0.8, tx: 40, ty: 30 }

    backend.drawSprite(ctx3, { ...state, worldTransform: wt3, dx: -16, dy: -16, alpha: 0.5, resolution: 1 })

    const ref3 = document.createElement('canvas')

    ref3.width = 100
    ref3.height = 80
    const r3 = ref3.getContext('2d')!

    r3.setTransform(wt3.a, wt3.b, wt3.c, wt3.d, wt3.tx, wt3.ty)
    r3.globalAlpha = 0.5
    r3.drawImage(src, 0, 0, 32, 32, -16, -16, 32, 32)

    const e = ctx3.getImageData(0, 0, 100, 80).data
    const f = r3.getImageData(0, 0, 100, 80).data
    let diff3 = 0

    for (let i = 0; i < e.length; i++) {
      // alpha 混合可能有 1 的舍入差
      if (Math.abs(e[i] - f[i]) > 1) diff3++
    }

    return { diff, diff2, diff3, hasTexture2D: typeof w.cc.Texture2D === 'function' }
  })

  expect(errors).toEqual([])
  expect(result.hasTexture2D).toBe(true)
  expect(result.diff).toBe(0)
  expect(result.diff2).toBe(0)
  expect(result.diff3).toBe(0)
})

test('WebGL 后端：共享上下文 + GPU 资源原语', async ({ page }) => {
  const errors: string[] = []

  page.on('pageerror', (e) => errors.push(String(e)))
  await page.goto(`file://${fixture}`)

  const result = await page.evaluate(() => {
    const w = window as unknown as Record<string, any>
    const backend = w.cocos2pixi.getBackend()

    const canvas = document.createElement('canvas')

    canvas.width = 64
    canvas.height = 64
    const gl = canvas.getContext('webgl', { stencil: true, alpha: false, premultipliedAlpha: true }) as WebGLRenderingContext

    if (!gl) {
      return { skip: true }
    }

    backend.attachWebGL(gl, canvas)

    // 上下文共享
    const shared = w.cc._renderContext === gl && (w as any).gl === gl

    // 着色器编译（cc.GLProgram 注入 precision + 内置 uniform）
    const prog = backend.compileProgram(
      gl,
      'attribute vec2 aPos; void main() { gl_Position = vec4(aPos, 0.0, 1.0); }',
      'void main() { gl_FragColor = vec4(1.0, 0.0, 0.0, 1.0); }',
    )

    // 纹理上传
    const src = document.createElement('canvas')

    src.width = 16
    src.height = 16
    const sctx = src.getContext('2d')!

    sctx.fillStyle = '#ff0000'
    sctx.fillRect(0, 0, 16, 16)
    const tex = backend.uploadTexture(gl, src)

    // 精确尺寸 RT（37x23 非 POT）
    const rt = backend.createRenderTarget(gl, 37, 23)

    gl.bindFramebuffer(gl.FRAMEBUFFER, rt.framebuffer)
    const complete = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE

    gl.viewport(0, 0, 37, 23)
    gl.clearColor(0, 1, 0, 1)
    gl.clear(gl.COLOR_BUFFER_BIT)

    const pixels = new Uint8Array(4)

    gl.readPixels(18, 11, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixels)
    gl.bindFramebuffer(gl.FRAMEBUFFER, null)

    rt.dispose()

    return {
      skip: false,
      shared,
      progOk: !!prog,
      texOk: !!tex,
      complete,
      green: pixels[1] === 255 && pixels[0] === 0,
    }
  })

  expect(errors).toEqual([])
  if (result.skip) {
    test.skip()

    return
  }
  expect(result.shared).toBe(true)
  expect(result.progOk).toBe(true)
  expect(result.texOk).toBe(true)
  expect(result.complete).toBe(true)
  expect(result.green).toBe(true)
})