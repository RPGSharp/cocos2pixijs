/**
 * M11 黄金基线采集：以原版 PIXI（MV 项目 js/libs/pixi.js）渲染 RPG Maker MV 项目，
 * 采集 title/map/menu × webgl/canvas 共 6 张确定性截图，作为回归对比基准。
 *
 * 用法：bun run baseline [--out 目录]
 * 默认输出 tests/golden/original/（git 忽略）。仅本地执行，不进 CI。
 */
import fs from 'node:fs'
import path from 'node:path'
import { assertLocalDeps, captureMode, repoRoot } from './lib/capture.mjs'

const outArg = process.argv.indexOf('--out')
const outDir = outArg > -1 ? path.resolve(process.argv[outArg + 1]) : path.join(repoRoot, 'tests/golden/original')

assertLocalDeps('original')
fs.mkdirSync(outDir, { recursive: true })

let failed = false

for (const mode of ['webgl', 'canvas']) {
  console.log(`\n[original/${mode}] 采集中…`)

  const shots = await captureMode('original', mode)

  if (shots.errors.length > 0) {
    console.error(`  页面 JS 异常：\n    ${shots.errors.join('\n    ')}`)
    failed = true
  }

  for (const scene of ['title', 'map', 'menu']) {
    const file = path.join(outDir, `${mode}-${scene}.png`)

    fs.writeFileSync(file, shots[scene])
    console.log(`  + ${path.relative(repoRoot, file)}（${(shots[scene].length / 1024).toFixed(0)} KB）`)
  }
}

if (failed) {
  console.error('\n基线采集存在页面异常，请检查后再用于回归对比')
  process.exit(1)
}

console.log(`\n基线完成：${outDir}`)