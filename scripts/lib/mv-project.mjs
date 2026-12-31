/**
 * RPG Maker MV 项目定位助手（脚本与浏览器测试共用）
 *
 * 项目路径优先取 MV_PROJECT 环境变量，否则使用调用方给定的默认路径
 * （约定为仓库兄弟目录下的 MV 项目）。
 */
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

/**
 * 解析 RPG Maker MV 项目根目录。
 * @param {string} fallback 默认路径（MV_PROJECT 未设置时使用）
 * @returns {string} 绝对路径
 */
export function resolveMvProject(fallback) {
  return path.resolve(process.env.MV_PROJECT || fallback)
}

/**
 * 把夹具中的 MV 脚本引用改写为实际 MV 项目路径，生成同目录临时夹具
 * （保持 ../../vendor、../../dist 等相对引用不变；file:// 可直接加载）。
 * @param {string} fixturePath 原夹具路径
 * @param {string} mvRoot MV 项目根目录
 * @param {string} name 临时夹具名后缀（各测试独立，避免并行写冲突）
 * @returns {string} 临时夹具路径
 */
export function prepareMvFixture(fixturePath, mvRoot, name) {
  const prefix = `${pathToFileURL(mvRoot).href}/`
  const html = fs.readFileSync(fixturePath, 'utf8').replaceAll('../../../Project1/', prefix)
  const tmp = path.join(path.dirname(fixturePath), `harness-mv.${name}.local.html`)

  fs.writeFileSync(tmp, html)

  return tmp
}