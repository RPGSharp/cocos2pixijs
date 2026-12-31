/**
 * M7 检查点：WebGLRenderer 构造/上下文事件/纹理绑定/投影语义/RenderTarget
 */
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { expect, test } from '@playwright/test'

const fixture = path.resolve(fileURLToPath(new URL('.', import.meta.url)), '../fixtures/harness-backend.html')

test('WebGLRenderer：构造/投影/纹理/离屏', async ({ page }) => {
  const errors: string[] = []

  page.on('pageerror', (e) => errors.push(String(e)))
  await page.goto(`file://${fixture}`)

  const result = await page.evaluate(() => {
    const w = window as unknown as Record<string, any>
    const PIXI = w.PIXI

    const canvas = document.createElement('canvas')

    // 插件注册（保留库依赖的静态方法）
    let pluginInited = false

    PIXI.WebGLRenderer.registerPlugin('dummy', function (this: any, renderer: any) {
      this.renderer = renderer
      this.destroy = () => {}
      pluginInited = true
    })

    const renderer = new PIXI.WebGLRenderer(64, 64, { view: canvas })

    // 投影语义（root：y 向下）——在离屏渲染前读取
    const rootFlag = renderer._activeRenderTarget.root
    const pm = renderer.rootRenderTarget.projectionMatrix
    const pmA = pm.a
    const pmD = pm.d
    const pmTy = pm.ty

    // 纹理绑定
    const src = document.createElement('canvas')

    src.width = 16
    src.height = 16
    src.getContext('2d')!.fillRect(0, 0, 16, 16)
    const base = new PIXI.BaseTexture(src)
    const loc = renderer.bindTexture(base, 0, true)
    const glTexture = base._glTextures[renderer.CONTEXT_UID]

    // 离屏 RenderTexture
    const rt = PIXI.RenderTexture.create(32, 32)
    const stage = new PIXI.Container()

    renderer.render(stage, rt)
    const rtTarget = rt.baseTexture._glRenderTargets[renderer.CONTEXT_UID]

    // 非 root 投影（y 向上）
    const pmOff = rtTarget.projectionMatrix

    // resize
    renderer.resize(128, 96)

    const out = {
      type: renderer.type,
      typeWebGL: PIXI.RENDERER_TYPE.WEBGL,
      hasGl: !!renderer.gl,
      contextUid: typeof renderer.CONTEXT_UID === 'number',
      root: rootFlag,
      pmA,
      pmD,
      pmTy,
      pluginInited,
      hasDummyPlugin: !!renderer.plugins.dummy,
      loc,
      hasGlTexture: !!glTexture && !!glTexture.texture,
      premultiplied: glTexture ? glTexture.premultiplyAlpha : null,
      hasRtTarget: !!rtTarget,
      offD: pmOff.d,
      offTy: pmOff.ty,
      width: renderer.width,
      height: renderer.height,
      ccShared: w.cc._renderContext === renderer.gl && (w as any).gl === renderer.gl,
    }

    renderer.destroy()

    return out
  })

  expect(errors).toEqual([])
  expect(result.type).toBe(result.typeWebGL)
  expect(result.hasGl).toBe(true)
  expect(result.contextUid).toBe(true)
  expect(result.root).toBe(true)
  // root 投影：a=2/w, d=-2/h, ty=1
  expect(result.pmA).toBeCloseTo(2 / 64, 10)
  expect(result.pmD).toBeCloseTo(-2 / 64, 10)
  expect(result.pmTy).toBeCloseTo(1, 10)
  expect(result.pluginInited).toBe(true)
  expect(result.hasDummyPlugin).toBe(true)
  expect(result.loc).toBe(0)
  expect(result.hasGlTexture).toBe(true)
  expect(result.premultiplied).toBe(true)
  expect(result.hasRtTarget).toBe(true)
  // 非 root 投影：d=+2/h, ty=-1
  expect(result.offD).toBeCloseTo(2 / 32, 10)
  expect(result.offTy).toBeCloseTo(-1, 10)
  expect(result.width).toBe(128)
  expect(result.height).toBe(96)
  expect(result.ccShared).toBe(true)
})