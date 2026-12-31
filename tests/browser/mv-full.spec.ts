/**
 * M10 检查点（二）：双模式完整 MV 端到端
 *
 * 以 HTTP 服务 RPG Maker MV 项目（注入 cocos2d.js + cocos2pixi.js，仅替换 pixi.js），
 * 驱动真实游戏流程：标题 → 新游戏地图行走(ShaderTilemap/Tilemap) → 菜单窗口
 * (滤镜+scissor+Bitmap.snap 背景) → 战斗 → 图片 OVERLAY/HARD_LIGHT → 色调
 * (ToneFilter/ToneSprite) → 存读档。webgl 与 ?canvas 各跑一遍。
 *
 * 像素断言：
 * - 蓝色图片 NORMAL → (0,0,255)；HARD_LIGHT（Cb=蓝）→ 恒 (0,0,255)；
 * - OVERLAY 期望值由背景像素按公式解析计算（容差 ±3）。
 *
 * 依赖 RPG Maker MV 项目（本地，MV_PROJECT 可指定路径）；CI 无该项目时自动跳过。
 */
import fs from 'node:fs'
import http from 'node:http'
import type { AddressInfo } from 'node:net'
import path from 'node:path'
import zlib from 'node:zlib'
import { fileURLToPath } from 'node:url'
import { expect, test } from '@playwright/test'
import { toCompatHtml } from '../../scripts/lib/compat-html.mjs'
import { resolveMvProject } from '../../scripts/lib/mv-project.mjs'

const here = path.resolve(fileURLToPath(new URL('.', import.meta.url)))
const projectRoot = resolveMvProject(path.resolve(here, '../../../Project1'))
const repoRoot = path.resolve(here, '../..')
const rpgCore = path.join(projectRoot, 'js/rpg_core.js')

// ---- 最小 PNG 生成（64x64 纯蓝，供图片混合测试；避免引入无类型依赖） ----

const CRC_TABLE = (() => {
  const table = new Uint32Array(256)

  for (let n = 0; n < 256; n++) {
    let c = n

    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    }
    table[n] = c >>> 0
  }

  return table
})()

function crc32(buf: Buffer): number {
  let c = 0xffffffff

  for (let i = 0; i < buf.length; i++) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8)
  }

  return (c ^ 0xffffffff) >>> 0
}

function pngChunk(type: string, data: Buffer): Buffer {
  const len = Buffer.alloc(4)

  len.writeUInt32BE(data.length)

  const body = Buffer.concat([Buffer.from(type, 'ascii'), data])
  const crc = Buffer.alloc(4)

  crc.writeUInt32BE(crc32(body))

  return Buffer.concat([len, body, crc])
}

function makeBluePng(): Buffer {
  const w = 64
  const h = 64
  const raw = Buffer.alloc((w * 4 + 1) * h)

  for (let y = 0; y < h; y++) {
    const row = y * (w * 4 + 1)

    raw[row] = 0 // filter: none
    for (let x = 0; x < w; x++) {
      const p = row + 1 + x * 4

      raw[p] = 0
      raw[p + 1] = 0
      raw[p + 2] = 255
      raw[p + 3] = 255
    }
  }

  const ihdr = Buffer.alloc(13)

  ihdr.writeUInt32BE(w, 0)
  ihdr.writeUInt32BE(h, 4)
  ihdr[8] = 8 // bit depth
  ihdr[9] = 6 // RGBA

  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', zlib.deflateSync(raw)),
    pngChunk('IEND', Buffer.alloc(0)),
  ])
}

// ---- 静态服务：RPG Maker MV 项目 + 兼容层注入 + 测试图片 ----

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
  const pic = makeBluePng()
  // 与集成目标一致：仅替换 pixi.js，其余脚本顺序不变。
  // 共享幂等改写：磁盘 index.html 无论原始还是已被 integrate 均可正确注入。
  const indexHtml = toCompatHtml(fs.readFileSync(path.join(projectRoot, 'index.html'), 'utf8'), {
    cocos2dSrc: '/__compat__/cocos2d.js',
    cocos2pixiSrc: '/__compat__/cocos2pixi.js',
  })

  const server = http.createServer((req, res) => {
    try {
      const pathname = decodeURIComponent(new URL(req.url || '/', 'http://127.0.0.1').pathname)
      let body: Buffer | null = null
      let type = 'application/octet-stream'

      if (pathname === '/' || pathname === '/index.html') {
        body = Buffer.from(indexHtml)
        type = 'text/html; charset=utf-8'
      } else if (pathname === '/__compat__/cocos2d.js') {
        body = fs.readFileSync(path.join(repoRoot, 'vendor/cocos2d.js'))
        type = MIME['.js']
      } else if (pathname === '/__compat__/cocos2pixi.js') {
        body = fs.readFileSync(path.join(repoRoot, 'dist/cocos2pixi.js'))
        type = MIME['.js']
      } else if (pathname === '/img/pictures/__compat_test.png') {
        body = pic
        type = 'image/png'
      } else {
        const file = path.normalize(path.join(projectRoot, pathname))

        if (!file.startsWith(projectRoot) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
          res.writeHead(404)
          res.end('not found')

          return
        }

        body = fs.readFileSync(file)
        type = MIME[path.extname(file).toLowerCase()] || type
      }

      res.writeHead(200, { 'Content-Type': type, 'Cache-Control': 'no-store' })
      res.end(body)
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

// ---- OVERLAY 期望值（蓝色源 Cb=(0,0,1)，背景 Cs 逐通道） ----

function expectedOverlay(bg: number[]): number[] {
  const out: number[] = []

  for (let i = 0; i < 3; i++) {
    const cs = bg[i] / 255
    const cb = i === 2 ? 1 : 0
    const cb2 = 2 * cb - 1
    const b = cs <= 0.5 ? 2 * cb * cs : cb2 + cs - cb2 * cs

    out.push(Math.round(b * 255))
  }

  out.push(255)

  return out
}

function near(actual: number[], expected: number[], tol: number): boolean {
  return actual.length === expected.length && actual.every((v, i) => Math.abs(v - expected[i]) <= tol)
}

function nonBlack(p: number[]): boolean {
  return p[0] + p[1] + p[2] > 0
}

for (const mode of ['webgl', 'canvas'] as const) {
  test(`MV 完整流程（${mode}）：标题→地图→菜单→战斗→图片混合→色调→存读档`, async ({ page }) => {
    test.setTimeout(180000)

    if (!fs.existsSync(rpgCore)) {
      test.skip(true, '缺少 RPG Maker MV 项目（CI 环境）')

      return
    }

    const errors: string[] = []

    page.on('pageerror', (e) => errors.push(String(e)))

    const server = await startServer()

    try {
      await page.goto(`http://127.0.0.1:${server.port}/${mode === 'canvas' ? '?canvas' : ''}`)

      const result = await page.evaluate(async (modeArg) => {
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

        // 手动渲染一帧并读像素（重置 MV 跳帧计数；WebGL 读屏需同任务内完成）
        const readPixel = (x: number, y: number): number[] => {
          w.Graphics._skipCount = 0
          w.Graphics.render(w.SceneManager._scene)

          if (w.Graphics.isWebGL()) {
            const gl = w.Graphics._renderer.gl
            const p = new Uint8Array(4)

            gl.readPixels(x, w.Graphics.height - y, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, p)

            return Array.from(p)
          }

          const ctx = w.Graphics._canvas.getContext('2d')

          return Array.from(ctx.getImageData(x, y, 1, 1).data)
        }

        // 1. 标题
        await waitUntil(() => isScene('Scene_Title'), '标题场景')

        const renderer = w.Graphics._renderer
        const isWebGL = w.Graphics.isWebGL()
        const contract = {
          mode: isWebGL ? 'webgl' : 'canvas',
          tilemap: !!renderer.plugins.tilemap,
          picture: !!renderer.plugins.picture,
          overlayDrawModes: isWebGL ? !!renderer.plugins.picture.drawModes[w.PIXI.BLEND_MODES.OVERLAY] : true,
          hardLightDrawModes: isWebGL ? !!renderer.plugins.picture.drawModes[w.PIXI.BLEND_MODES.HARD_LIGHT] : true,
        }

        // 2. 新游戏 → 地图
        w.DataManager.setupNewGame()
        w.SceneManager.goto(w.Scene_Map)
        await waitUntil(() => isScene('Scene_Map') && w.SceneManager._scene.isReady(), '地图就绪')
        await sleep(500)

        const tilemapName = w.SceneManager._scene._spriteset._tilemap.constructor.name
        const x0 = w.$gamePlayer.x
        const y0 = w.$gamePlayer.y
        let moved = false

        for (const d of [6, 2, 8, 4]) {
          w.$gamePlayer.moveStraight(d)
          await sleep(500)
          if (w.$gamePlayer.x !== x0 || w.$gamePlayer.y !== y0) {
            moved = true
            break
          }
        }

        const mapPixel = readPixel(408, 312)

        // 3. 菜单（触发 Bitmap.snap 背景 + WindowLayer 滤镜/scissor）
        w.SceneManager.push(w.Scene_Menu)
        await waitUntil(() => isScene('Scene_Menu') && w.SceneManager._scene.isReady(), '菜单就绪')
        await sleep(500)

        const snapOk = w.SceneManager._backgroundBitmap instanceof w.Bitmap
        const menuPixel = readPixel(408, 312)

        w.SceneManager.pop()
        await waitUntil(() => isScene('Scene_Map'), '返回地图')
        await sleep(300)

        // 4. 战斗
        w.BattleManager.setup(1, true, false)
        w.SceneManager.push(w.Scene_Battle)
        await waitUntil(() => isScene('Scene_Battle') && w.SceneManager._scene.isReady(), '战斗就绪')
        await sleep(800)

        const troopCount = w.$gameTroop.members().length
        const battlePixel = readPixel(408, 312)

        w.SceneManager.pop()
        await waitUntil(() => isScene('Scene_Map'), '返回地图 2')
        await sleep(300)

        // 5. 图片 OVERLAY/HARD_LIGHT
        const px = 132
        const py = 132
        const bgPixel = readPixel(px, py)

        w.$gameScreen.showPicture(1, '__compat_test', 0, 100, 100, 100, 100, 255, 0)
        await waitUntil(() => {
          const pc = w.SceneManager._scene._spriteset._pictureContainer

          return pc.children.length > 0 && pc.children[0]._bitmap && pc.children[0]._bitmap.isReady()
        }, '图片就绪')
        await sleep(300)

        const normalPixel = readPixel(px, py)
        const picSprite = w.SceneManager._scene._spriteset._pictureContainer.children[0]

        // 经 Game_Picture 设置混合类型（Sprite_Picture.updateOther 每帧同步到精灵）
        w.$gameScreen.picture(1)._blendMode = w.PIXI.BLEND_MODES.OVERLAY
        await sleep(150) // 等待 rAF 应用 blendMode + _speedUpCustomBlendModes 挂 stage 滤镜

        // 隐藏图片读当前帧背景，随后立即读混合结果：
        // 两次手动渲染之间无场景更新，避免水面 autotile 动画改变背景
        picSprite.opacity = 0
        const bgForOverlay = readPixel(px, py)

        picSprite.opacity = 255
        const overlayPixel = readPixel(px, py)

        w.$gameScreen.picture(1)._blendMode = w.PIXI.BLEND_MODES.HARD_LIGHT
        await sleep(150)
        const hardLightPixel = readPixel(px, py)

        w.$gameScreen.erasePicture(1)
        await sleep(200)

        // 6. 色调
        const preTonePixel = readPixel(408, 312)

        w.$gameScreen.startTint([68, -68, 0, 68], 1)
        await sleep(500)

        const tonePixel = readPixel(408, 312)
        // tone() 返回内部数组引用，后续重置会原地改写，必须快照
        const tone = w.$gameScreen.tone().slice()
        let toneFilterOk = true

        if (isWebGL) {
          const m = w.SceneManager._scene._spriteset._toneFilter.uniforms.m

          toneFilterOk = Math.abs(m[3] - 68 / 255) < 0.01
        }

        w.$gameScreen.startTint([0, 0, 0, 0], 1)
        await sleep(400)

        // 7. 存读档
        w.$gamePlayer.locate(3, 4)
        await sleep(150)
        const saveOk = w.DataManager.saveGame(1)

        w.$gamePlayer.locate(10, 8)
        await sleep(150)
        const loadOk = w.DataManager.loadGame(1)
        const restored = w.$gamePlayer.x === 3 && w.$gamePlayer.y === 4

        w.SceneManager.goto(w.Scene_Map)
        await waitUntil(() => isScene('Scene_Map') && w.SceneManager._scene.isReady(), '地图重载')
        await sleep(400)

        const finalPixel = readPixel(408, 312)

        return {
          modeArg,
          contract,
          tilemapName,
          moved,
          mapPixel,
          snapOk,
          menuPixel,
          troopCount,
          battlePixel,
          bgPixel,
          bgForOverlay,
          normalPixel,
          overlayPixel,
          hardLightPixel,
          tone,
          toneFilterOk,
          preTonePixel,
          tonePixel,
          saveOk,
          loadOk,
          restored,
          finalPixel,
        }
      }, mode)

      // 加载契约
      expect(errors).toEqual([])
      expect(result.contract.mode).toBe(mode)
      expect(result.contract.tilemap).toBe(true)
      expect(result.contract.picture).toBe(true)
      expect(result.contract.overlayDrawModes).toBe(true)
      expect(result.contract.hardLightDrawModes).toBe(true)

      // 地图
      expect(result.tilemapName).toBe(mode === 'webgl' ? 'ShaderTilemap' : 'Tilemap')
      expect(result.moved).toBe(true)
      expect(nonBlack(result.mapPixel)).toBe(true)

      // 菜单（Bitmap.snap + 窗口）
      expect(result.snapOk).toBe(true)
      expect(nonBlack(result.menuPixel)).toBe(true)

      // 战斗
      expect(result.troopCount).toBe(2)
      expect(nonBlack(result.battlePixel)).toBe(true)

      // 图片混合
      expect(near(result.normalPixel, [0, 0, 255, 255], 2)).toBe(true)
      expect(near(result.overlayPixel, expectedOverlay(result.bgForOverlay), 3)).toBe(true)
      expect(near(result.hardLightPixel, [0, 0, 255, 255], 2)).toBe(true)

      // 色调
      expect(result.tone).toEqual([68, -68, 0, 68])
      expect(result.toneFilterOk).toBe(true)
      expect(result.tonePixel).not.toEqual(result.preTonePixel)

      // 存读档
      expect(result.saveOk).toBe(true)
      expect(result.loadOk).toBe(true)
      expect(result.restored).toBe(true)
      expect(nonBlack(result.finalPixel)).toBe(true)

      // 全流程零 JS 异常
      expect(errors).toEqual([])
    } finally {
      await server.close()
    }
  })
}