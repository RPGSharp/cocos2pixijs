/**
 * M11 集成脚本：把兼容层注入 ../Project1 MV 模板
 *
 * 1. 拷贝 vendor/cocos2d.js 与 dist/cocos2pixi.js 到 Project1/js/libs/；
 * 2. 幂等改写 index.html：仅注释 pixi.js，紧随其后插入两条兼容层脚本，
 *    其余脚本（pixi-tilemap/pixi-picture/rpg_* 等）原样保留；
 * 3. 校验并打印最终加载顺序。
 *
 * 用法：bun run integrate（重复执行不会重复插入/注释）
 * 仅本地执行，不进 CI。
 */
import fs from 'node:fs'
import path from 'node:path'
import { assertLocalDeps, projectRoot, repoRoot } from './lib/capture.mjs'
import { listScriptSrcs, toCompatHtml } from './lib/compat-html.mjs'

/** 用户指定的最终加载顺序（pixi.js 已注释，不在其中） */
const EXPECTED_ORDER = [
  'js/libs/cocos2d.js',
  'js/libs/cocos2pixi.js',
  'js/libs/pixi-tilemap.js',
  'js/libs/pixi-picture.js',
  'js/libs/fpsmeter.js',
  'js/libs/lz-string.js',
  'js/libs/iphone-inline-video.browser.js',
  'js/rpg_core.js',
  'js/rpg_managers.js',
  'js/rpg_objects.js',
  'js/rpg_scenes.js',
  'js/rpg_sprites.js',
  'js/rpg_windows.js',
  'js/plugins.js',
  'js/main.js',
]

assertLocalDeps('compat')

// 1. 拷贝后端与兼容层（内容相同则跳过，保持幂等）
for (const rel of ['vendor/cocos2d.js', 'dist/cocos2pixi.js']) {
  const src = path.join(repoRoot, rel)
  const dest = path.join(projectRoot, 'js/libs', path.basename(rel))
  const body = fs.readFileSync(src)

  if (fs.existsSync(dest) && fs.readFileSync(dest).equals(body)) {
    console.log(`= ${path.relative(projectRoot, dest)}（已是最新，跳过）`)
  } else {
    fs.writeFileSync(dest, body)
    console.log(`+ ${path.relative(projectRoot, dest)}（${(body.length / 1024).toFixed(0)} KB）`)
  }
}

// 2. 幂等改写 index.html
const indexPath = path.join(projectRoot, 'index.html')
const before = fs.readFileSync(indexPath, 'utf8')
const after = toCompatHtml(before)

if (after === before) {
  console.log('= index.html（已是兼容形态，跳过）')
} else {
  fs.writeFileSync(indexPath, after)
  console.log('+ index.html（注释 pixi.js，插入 cocos2d.js + cocos2pixi.js）')
}

// 3. 校验加载顺序
const order = listScriptSrcs(fs.readFileSync(indexPath, 'utf8'))

console.log('\n最终加载顺序：')
order.forEach((src, i) => console.log(`  ${String(i + 1).padStart(2)}. ${src}`))

if (JSON.stringify(order) !== JSON.stringify(EXPECTED_ORDER)) {
  console.error('\n加载顺序与预期不符，请人工检查 index.html')
  process.exit(1)
}

console.log('\n集成完成：顺序校验通过。浏览器打开 Project1/index.html 即可运行。')