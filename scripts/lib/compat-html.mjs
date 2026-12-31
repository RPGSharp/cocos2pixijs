/**
 * index.html 幂等改写工具（integrate / baseline / regression / 浏览器测试共用）
 *
 * 约定：
 * - 原始形态：pixi.js 脚本行未被注释，且不含 cocos2d.js / cocos2pixi.js 脚本行；
 * - 兼容形态：pixi.js 脚本行被单行 HTML 注释包裹，紧随其后插入两条兼容层脚本行。
 *
 * toOriginalHtml 先把任意形态归一化为原始形态，toCompatHtml 再在原始形态上
 * 生成兼容形态，因此两者天然幂等，且可互相还原。
 */

/** 匹配 pixi.js 的 <script> 标签（不含注释包裹） */
const PIXI_SCRIPT_RE = /<script[^>]*\bsrc=["']js\/libs\/pixi\.js["'][^>]*>\s*<\/script>/

/** 匹配被单行注释包裹的 pixi.js 标签（integrate 产物） */
const COMMENTED_PIXI_RE =
  /<!--[ \t]*(<script[^>]*\bsrc=["']js\/libs\/pixi\.js["'][^>]*>\s*<\/script>)[ \t]*-->/

/** 匹配整行兼容层脚本（js/libs/ 或 /__compat__/ 前缀均识别），含行尾换行 */
const COMPAT_SCRIPT_LINE_RE =
  /^[ \t]*<script[^>]*\bsrc=["'](?:js\/libs|\/__compat__)\/(?:cocos2d|cocos2pixi)\.js["'][^>]*>\s*<\/script>[ \t]*\r?\n?/gm

/**
 * 归一化为原始 PIXI 加载形态（幂等）。
 * 移除兼容层脚本行、还原被注释的 pixi.js；极端情况下 pixi.js 缺失则补回。
 * @param {string} html
 * @returns {string}
 */
export function toOriginalHtml(html) {
  let out = html.replace(COMPAT_SCRIPT_LINE_RE, '')

  out = out.replace(COMMENTED_PIXI_RE, '$1')

  if (!PIXI_SCRIPT_RE.test(out)) {
    out = out.replace(
      /([ \t]*)(<script[^>]*\bsrc=["']js\/libs\/pixi-tilemap\.js["'][^>]*>\s*<\/script>)/,
      '$1<script type="text/javascript" src="js/libs/pixi.js"></script>\n$1$2',
    )
  }

  return out
}

/**
 * 生成兼容层加载形态（幂等）：仅注释 pixi.js，其余脚本顺序不变。
 * @param {string} html
 * @param {{ cocos2dSrc?: string, cocos2pixiSrc?: string }} [srcs]
 *   脚本地址。落盘集成用 js/libs/…；HTTP 注入测试用 /__compat__/…
 * @returns {string}
 */
export function toCompatHtml(html, srcs = {}) {
  const cocos2dSrc = srcs.cocos2dSrc || 'js/libs/cocos2d.js'
  const cocos2pixiSrc = srcs.cocos2pixiSrc || 'js/libs/cocos2pixi.js'
  const original = toOriginalHtml(html)

  return original.replace(PIXI_SCRIPT_RE, (tag, offset, str) => {
    const lineStart = str.lastIndexOf('\n', offset - 1) + 1
    const indent = /^[ \t]*/.exec(str.slice(lineStart, offset))[0]

    return (
      `<!-- ${tag} -->\n` +
      `${indent}<script type="text/javascript" src="${cocos2dSrc}"></script>\n` +
      `${indent}<script type="text/javascript" src="${cocos2pixiSrc}"></script>`
    )
  })
}

/**
 * 提取 HTML 中全部脚本 src（按出现顺序），用于校验加载顺序。
 * @param {string} html
 * @returns {string[]}
 */
export function listScriptSrcs(html) {
  const out = []
  // 先剔除 HTML 注释（被注释的 pixi.js 不参与加载顺序）
  const re = /<script[^>]*\bsrc=["']([^"']+)["'][^>]*>/g
  const active = html.replace(/<!--[\s\S]*?-->/g, '')
  let m

  while ((m = re.exec(active))) {
    out.push(m[1])
  }

  return out
}

/**
 * 判断 HTML 是否已处于兼容层集成形态（pixi.js 被注释且两条兼容脚本在加载）。
 * @param {string} html
 * @returns {boolean}
 */
export function isCompatIntegrated(html) {
  const srcs = listScriptSrcs(html)

  return (
    !srcs.includes('js/libs/pixi.js') &&
    srcs.includes('js/libs/cocos2d.js') &&
    srcs.includes('js/libs/cocos2pixi.js')
  )
}