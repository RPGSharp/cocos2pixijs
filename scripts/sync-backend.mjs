#!/usr/bin/env bun
/**
 * sync-backend.mjs —— 刷新 vendor/ 后端快照
 *
 * 作用：在兄弟仓库 ../cocos2djs 执行构建，并把产物、类型声明、许可与版本信息
 * 拷贝进本仓库 vendor/，使仓库与 CI 自包含（不依赖兄弟仓库即可构建/测试）。
 *
 * 后端升级流程：bun run sync:backend → 提交 → CI 验证 → bun run integrate。
 * 兼容层（src/）零改动。
 *
 * 用法：
 *   bun run sync:backend            # 构建并刷新
 *   bun run sync:backend --no-build # 仅拷贝已有产物（跳过构建）
 */
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(fileURLToPath(new URL('..', import.meta.url)))
const SRC = path.resolve(ROOT, '../cocos2djs')
const noBuild = process.argv.includes('--no-build')

if (!fs.existsSync(SRC)) {
  console.error('未找到兄弟仓库 ../cocos2djs，无法刷新后端快照。')
  process.exit(1)
}

if (!noBuild) {
  console.log('在 ../cocos2djs 执行 bun run build …')
  execFileSync('bun', ['run', 'build'], { cwd: SRC, stdio: 'inherit' })
}

const artifact = path.join(SRC, 'cocos2d.js')
if (!fs.existsSync(artifact)) {
  console.error('../cocos2djs/cocos2d.js 不存在，请先构建。')
  process.exit(1)
}

const vendor = path.join(ROOT, 'vendor')
fs.mkdirSync(vendor, { recursive: true })

// 引擎单文件产物
fs.copyFileSync(artifact, path.join(vendor, 'cocos2d.js'))
// TypeScript 声明（整目录拷贝，保留 /// <reference> 相对结构）
fs.cpSync(path.join(SRC, '@types'), path.join(vendor, 'cc-types'), { recursive: true })
// 后端许可原文（MIT）
fs.copyFileSync(path.join(SRC, 'LICENSE'), path.join(vendor, 'LICENSE.cocos2djs'))

// 版本溯源信息
let commit = 'unknown'
try {
  commit = execFileSync('git', ['rev-parse', '--short', 'HEAD'], { cwd: SRC }).toString().trim()
} catch {
  // 兄弟仓库无 git 信息时忽略
}
fs.writeFileSync(
  path.join(vendor, 'VERSION'),
  `source: ../cocos2djs\ncommit: ${commit}\nbuilt: ${new Date().toISOString()}\n`,
)

console.log('vendor/ 已刷新：cocos2d.js + cc-types/ + LICENSE.cocos2djs + VERSION')