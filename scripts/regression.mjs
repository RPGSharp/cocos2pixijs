/**
 * M11 黄金回归：采集兼容层（vendor/cocos2d.js + dist/cocos2pixi.js）截图，
 * 与原版 PIXI 黄金基线逐像素对比（pixelmatch），输出差异报告与 diff 图。
 *
 * 用法：bun run regression [--baseline 目录] [--tolerance 0.02] [--threshold 0.2]
 *   --baseline   基线目录（默认 tests/golden/original）
 *   --tolerance  允许的差异像素占比上限（默认 2%）
 *   --threshold  pixelmatch 单像素颜色距离阈值（0~1，默认 0.2）
 *
 * 前置：先执行 bun run baseline 生成基线；兼容层改动后先 bun run build。
 * 仅本地执行，不进 CI。退出码：0 全部通过 / 1 存在超差或异常。
 */
import fs from 'node:fs'
import path from 'node:path'
import pixelmatch from 'pixelmatch'
import { PNG } from 'pngjs'
import { assertLocalDeps, captureMode, repoRoot } from './lib/capture.mjs'

function argOf(name, fallback) {
  const i = process.argv.indexOf(name)

  return i > -1 ? process.argv[i + 1] : fallback
}

const baselineDir = path.resolve(argOf('--baseline', path.join(repoRoot, 'tests/golden/original')))
const tolerance = Number(argOf('--tolerance', '0.02'))
const threshold = Number(argOf('--threshold', '0.2'))
const compatDir = path.join(repoRoot, 'tests/golden/compat')
const diffDir = path.join(repoRoot, 'tests/golden/diff')

assertLocalDeps('compat')

if (!fs.existsSync(baselineDir)) {
  console.error(`缺少基线目录 ${baselineDir}，请先执行 bun run baseline`)
  process.exit(1)
}

fs.mkdirSync(compatDir, { recursive: true })
fs.mkdirSync(diffDir, { recursive: true })

const report = []
let failed = false

for (const mode of ['webgl', 'canvas']) {
  console.log(`\n[compat/${mode}] 采集中…`)

  const shots = await captureMode('compat', mode)

  if (shots.errors.length > 0) {
    console.error(`  页面 JS 异常：\n    ${shots.errors.join('\n    ')}`)
    failed = true
  }

  for (const scene of ['title', 'map', 'menu']) {
    const name = `${mode}-${scene}`
    const compatFile = path.join(compatDir, `${name}.png`)

    fs.writeFileSync(compatFile, shots[scene])

    const baselineFile = path.join(baselineDir, `${name}.png`)

    if (!fs.existsSync(baselineFile)) {
      console.error(`  ! ${name}：缺少基线 ${baselineFile}`)
      failed = true
      continue
    }

    const a = PNG.sync.read(fs.readFileSync(baselineFile))
    const b = PNG.sync.read(shots[scene])

    if (a.width !== b.width || a.height !== b.height) {
      console.error(`  ! ${name}：尺寸不一致（基线 ${a.width}x${a.height} / 兼容 ${b.width}x${b.height}）`)
      failed = true
      continue
    }

    const diff = new PNG({ width: a.width, height: a.height })
    const diffPixels = pixelmatch(a.data, b.data, diff.data, a.width, a.height, { threshold })
    const ratio = diffPixels / (a.width * a.height)
    const pass = ratio <= tolerance
    const diffFile = path.join(diffDir, `${name}.png`)

    fs.writeFileSync(diffFile, PNG.sync.write(diff))
    report.push({ name, mode, scene, diffPixels, ratio, pass })

    if (!pass) {
      failed = true
    }

    console.log(
      `  ${pass ? '✓' : '✗'} ${name}：差异 ${diffPixels} 像素（${(ratio * 100).toFixed(3)}%，容差 ${(tolerance * 100).toFixed(2)}%）→ ${path.relative(repoRoot, diffFile)}`,
    )
  }
}

fs.writeFileSync(path.join(repoRoot, 'tests/golden/report.json'), JSON.stringify({ tolerance, threshold, report }, null, 2))

console.log(`\n报告：tests/golden/report.json；diff 图：tests/golden/diff/`)

if (failed) {
  console.error('回归未通过：存在超差截图或页面异常')
  process.exit(1)
}

console.log('回归通过：全部截图在容差内')