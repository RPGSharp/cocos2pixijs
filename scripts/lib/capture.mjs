/**
 * 黄金基线 / 回归对比共用的截图采集器
 *
 * - HTTP 服务 RPG Maker MV 项目，index.html 按 variant 即时改写：
 *   - original：原始 PIXI（pixi.js）
 *   - compat：cocos2d.js（vendor/）+ cocos2pixi.js（dist/），经 /__compat__/ 注入
 *   改写是幂等的，磁盘上的 index.html 无论是否已被 integrate 都不影响结果。
 * - 确定性驱动：等待场景就绪后 SceneManager.stop() 冻结主循环，
 *   重置 Graphics.frameCount，手动执行固定次数的 changeScene()/updateScene()，
 *   再渲染一帧并 toDataURL 取图（同任务内读回，WebGL 无需 preserveDrawingBuffer）。
 * - 采集场景：title（标题）/ map（新游戏地图）/ menu（菜单：snap 背景+窗口+滤镜/scissor）。
 *
 * 仅本地执行（依赖 RPG Maker MV 项目与已安装的 chromium），不进 CI。
 */
import fs from 'node:fs'
import http from 'node:http'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'
import { toCompatHtml, toOriginalHtml } from './compat-html.mjs'
import { resolveMvProject } from './mv-project.mjs'

const here = path.dirname(fileURLToPath(import.meta.url))

export const repoRoot = path.resolve(here, '../..')
/** RPG Maker MV 项目根目录（默认兄弟目录，可用 MV_PROJECT 环境变量指定） */
export const projectRoot = resolveMvProject(path.resolve(repoRoot, '../Project1'))

const MIME = {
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

/** 校验本地依赖（RPG Maker MV 项目 / 构建产物），缺失则退出 */
export function assertLocalDeps(variant) {
  if (!fs.existsSync(path.join(projectRoot, 'js/rpg_core.js'))) {
    console.error(`缺少 RPG Maker MV 项目：${projectRoot}（baseline/regression 仅本地执行）`)
    process.exit(1)
  }

  if (variant === 'compat') {
    for (const rel of ['vendor/cocos2d.js', 'dist/cocos2pixi.js']) {
      if (!fs.existsSync(path.join(repoRoot, rel))) {
        console.error(`缺少 ${rel}，请先执行 bun run sync:backend && bun run build`)
        process.exit(1)
      }
    }
  }
}

/**
 * 启动静态服务（随机端口）。
 * @param {'original'|'compat'} variant
 * @returns {Promise<{ port: number, close: () => Promise<void> }>}
 */
export async function startServer(variant) {
  const raw = fs.readFileSync(path.join(projectRoot, 'index.html'), 'utf8')
  const indexHtml =
    variant === 'compat'
      ? toCompatHtml(raw, {
          cocos2dSrc: '/__compat__/cocos2d.js',
          cocos2pixiSrc: '/__compat__/cocos2pixi.js',
        })
      : toOriginalHtml(raw)

  const server = http.createServer((req, res) => {
    try {
      const pathname = decodeURIComponent(new URL(req.url || '/', 'http://127.0.0.1').pathname)
      let body = null
      let type = 'application/octet-stream'

      if (pathname === '/' || pathname === '/index.html') {
        body = Buffer.from(indexHtml)
        type = MIME['.html']
      } else if (pathname === '/__compat__/cocos2d.js') {
        body = fs.readFileSync(path.join(repoRoot, 'vendor/cocos2d.js'))
        type = MIME['.js']
      } else if (pathname === '/__compat__/cocos2pixi.js') {
        body = fs.readFileSync(path.join(repoRoot, 'dist/cocos2pixi.js'))
        type = MIME['.js']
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

  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))

  const port = server.address().port

  return {
    port,
    close: () => new Promise((resolve) => server.close(() => resolve())),
  }
}

/**
 * 页内确定性驱动：采集 title/map/menu 三帧（dataURL）。
 * 以字符串形式注入 page.evaluate，避免打包依赖。
 */
const DRIVER = async () => {
  const w = window
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
  const isScene = (name) => !!w.SceneManager._scene && w.SceneManager._scene.constructor.name === name
  const waitUntil = async (fn, what, timeout = 30000) => {
    const t0 = Date.now()

    while (!fn()) {
      if (Date.now() - t0 > timeout) {
        throw new Error(`等待超时：${what}`)
      }
      await sleep(50)
    }
  }

  // 固定步数推进：不依赖真实时间，帧计数手动递增（模拟 Graphics.render 的自增）
  const step = (n) => {
    for (let i = 0; i < n; i++) {
      w.SceneManager.changeScene()
      w.SceneManager.updateScene()
      w.Graphics.frameCount++
    }
  }
  // 渲染并取图（重置 MV 跳帧计数；同任务内 toDataURL 保证 WebGL 读回）。
  // 原版 PIXI 对新场景的首次 WebGL 渲染用于资源上传（pixi-tilemap 路径首帧为空），
  // 第二帧才是稳定画面；正常 MV 主循环每帧渲染故不可感知。此处固定渲染两帧取第二帧。
  const render = () => {
    w.Graphics._skipCount = 0
    w.Graphics.render(w.SceneManager._scene)
    w.Graphics._skipCount = 0
    w.Graphics.render(w.SceneManager._scene)

    return w.Graphics._canvas.toDataURL('image/png')
  }

  // 1. 标题：正常循环等待就绪（含字体/图片加载），随后冻结主循环
  await waitUntil(() => isScene('Scene_Title') && w.SceneManager._sceneStarted, '标题场景')
  w.SceneManager.stop()
  await sleep(100) // 让已排队的 rAF 帧结束

  w.Graphics.frameCount = 0
  step(120) // 淡入与窗口打开动画收敛
  const title = render()

  // 2. 新游戏 → 地图（等待加载期间不推进场景，保证步数确定）
  w.DataManager.setupNewGame()
  w.SceneManager.goto(w.Scene_Map)
  w.SceneManager.changeScene()
  await waitUntil(() => isScene('Scene_Map') && w.SceneManager._scene.isReady(), '地图就绪')
  w.SceneManager.updateScene() // start()
  w.Graphics.frameCount = 0
  step(180) // 淡入完成；水面 autotile 动画停在确定帧
  const map = render()

  // 3. 菜单：terminate 时 snap 背景（blur）+ 窗口打开 + WindowLayer 滤镜/scissor
  w.SceneManager.push(w.Scene_Menu)
  w.SceneManager.changeScene()
  await waitUntil(() => isScene('Scene_Menu') && w.SceneManager._scene.isReady(), '菜单就绪')
  w.SceneManager.updateScene()
  w.Graphics.frameCount = 0
  step(120)
  const menu = render()

  return { title, map, menu }
}

/**
 * 采集一个渲染模式（webgl / canvas）的三场景截图。
 * @param {'original'|'compat'} variant
 * @param {'webgl'|'canvas'} mode
 * @returns {Promise<{ title: Buffer, map: Buffer, menu: Buffer, errors: string[] }>}
 */
export async function captureMode(variant, mode) {
  const server = await startServer(variant)
  // 与 playwright.config.ts 一致：无 GPU 环境使用 SwiftShader 软件 WebGL
  const browser = await chromium.launch({
    headless: true,
    args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'],
  })

  try {
    const page = await browser.newPage()
    const errors = []

    page.on('pageerror', (e) => errors.push(String(e)))

    await page.goto(`http://127.0.0.1:${server.port}/${mode === 'canvas' ? '?canvas' : ''}`)

    const shots = await page.evaluate(DRIVER)
    const out = { errors }

    for (const name of ['title', 'map', 'menu']) {
      out[name] = Buffer.from(shots[name].split(',')[1], 'base64')
    }

    return out
  } finally {
    await browser.close()
    await server.close()
  }
}