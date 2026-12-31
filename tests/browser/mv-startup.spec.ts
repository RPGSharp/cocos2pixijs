/**
 * 验收测试：RPG Maker MV 项目正常启动（真实集成形态）
 *
 * 直接以 HTTP 服务磁盘上已集成的 MV 项目（不做任何注入），验证：
 * - 渲染器成功创建（Graphics._renderer 非 null；MV 的 _createRenderer 会吞异常置 null）；
 * - 自然 rAF 主循环推进至标题场景（覆盖 SceneManager.updateMain → Graphics.render 路径）；
 * - 新游戏 → 地图 → 菜单 → 存读档全流程零 JS 异常。
 * auto / ?canvas / ?webgl 各跑一遍。
 *
 * 前置：先运行 `bun run integrate`（磁盘 index.html 需为兼容形态且 js/libs/ 产物最新）。
 * 依赖 RPG Maker MV 项目（本地，MV_PROJECT 可指定路径）；CI 无该项目时自动跳过。
 */
import fs from 'node:fs'
import http from 'node:http'
import type { AddressInfo } from 'node:net'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { expect, test } from '@playwright/test'
import { isCompatIntegrated } from '../../scripts/lib/compat-html.mjs'
import { resolveMvProject } from '../../scripts/lib/mv-project.mjs'

const here = path.resolve(fileURLToPath(new URL('.', import.meta.url)))
const projectRoot = resolveMvProject(path.resolve(here, '../../../Project1'))
const indexPath = path.join(projectRoot, 'index.html')
const integrated = fs.existsSync(indexPath) && isCompatIntegrated(fs.readFileSync(indexPath, 'utf8'))

const MIME: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.png': 'image/png',
  '.css': 'text/css',
  '.ttf': 'font/ttf',
  '.woff': 'font/woff',
  '.ogg': 'audio/ogg',
  '.m4a': 'audio/mp4',
  '.ico': 'image/x-icon',
  '.svg': 'image/svg+xml',
}

async function startServer(): Promise<{ port: number; close: () => Promise<void> }> {
  const server = http.createServer((req, res) => {
    try {
      const pathname = decodeURIComponent(new URL(req.url || '/', 'http://127.0.0.1').pathname)
      const file = path.normalize(path.join(projectRoot, pathname))

      if (!file.startsWith(projectRoot) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
        res.writeHead(404)
        res.end('not found')

        return
      }

      res.writeHead(200, {
        'Content-Type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream',
        'Cache-Control': 'no-store',
      })
      fs.createReadStream(file).pipe(res)
    } catch {
      res.writeHead(500)
      res.end()
    }
  })

  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve))

  const port = (server.address() as AddressInfo).port

  return {
    port,
    close: () => new Promise<void>((resolve) => server.close(() => resolve())),
  }
}

for (const mode of ['auto', 'canvas', 'webgl'] as const) {
  test(`MV 项目启动（${mode}）：渲染器创建 + 标题→地图→菜单→存读档`, async ({ page }) => {
    test.setTimeout(120000)

    if (!integrated) {
      test.skip(true, 'MV 项目未集成或不存在（先运行 bun run integrate；CI 环境自动跳过）')

      return
    }

    const errors: string[] = []

    page.on('pageerror', (e) => errors.push(String(e)))
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push('[console] ' + m.text())
    })

    const server = await startServer()

    try {
      await page.goto(`http://127.0.0.1:${server.port}/index.html${mode === 'auto' ? '' : '?' + mode}`)

      const result = await page.evaluate(async () => {
        const w = window as unknown as Record<string, any>
        const sleep = (ms: number): Promise<void> => new Promise((r) => setTimeout(r, ms))
        const waitUntil = async (fn: () => boolean, what: string, timeout = 30000): Promise<void> => {
          const t0 = Date.now()

          while (!fn()) {
            if (Date.now() - t0 > timeout) {
              throw new Error(`等待超时：${what}`)
            }
            await sleep(50)
          }
        }
        const isScene = (name: string): boolean => !!w.SceneManager._scene && w.SceneManager._scene.constructor.name === name

        // 1. 渲染器创建（MV _createRenderer 吞异常置 null，此处必须非 null）
        const rendererOk = !!w.Graphics._renderer
        const rendererType = w.Graphics.isWebGL() ? 'webgl' : 'canvas'

        // 2. 自然 rAF 循环推进到标题（不手动驱动）
        await waitUntil(() => isScene('Scene_Title'), '标题场景')
        // MV 在 Splash→Title 时经 setupNewGame 重置 frameCount，
        // 场景切换瞬间可能尚未渲染第一帧 → 等待自然渲染发生
        await waitUntil(() => w.Graphics.frameCount > 0, '标题首帧渲染')
        const titleFrames = w.Graphics.frameCount

        // 3. 新游戏 → 地图，主循环持续渲染
        w.DataManager.setupNewGame()
        w.SceneManager.goto(w.Scene_Map)
        await waitUntil(() => isScene('Scene_Map') && w.SceneManager._scene.isReady(), '地图就绪')
        await sleep(1500)
        const mapFrames = w.Graphics.frameCount

        // 4. 菜单
        w.SceneManager.push(w.Scene_Menu)
        await waitUntil(() => isScene('Scene_Menu') && w.SceneManager._scene.isReady(), '菜单就绪')
        await sleep(500)
        w.SceneManager.pop()
        await waitUntil(() => isScene('Scene_Map'), '返回地图')

        // 5. 存读档
        const saveOk = w.DataManager.saveGame(1)

        await sleep(300)
        const loadOk = w.DataManager.loadGame(1)

        await sleep(500)

        return {
          rendererOk,
          rendererType,
          titleFrames,
          mapFrames,
          saveOk,
          loadOk,
          rendererStillOk: !!w.Graphics._renderer,
        }
      })

      expect(result.rendererOk).toBe(true)
      expect(result.rendererType).toBe(mode === 'auto' ? result.rendererType : mode)
      expect(result.titleFrames).toBeGreaterThan(0)
      // 地图阶段主循环渲染了足够帧数（覆盖 Graphics.render 报错路径）
      expect(result.mapFrames - result.titleFrames).toBeGreaterThan(30)
      expect(result.saveOk).toBe(true)
      expect(result.loadOk).toBe(true)
      expect(result.rendererStillOk).toBe(true)
      expect(errors).toEqual([])
    } finally {
      await server.close()
    }
  })
}