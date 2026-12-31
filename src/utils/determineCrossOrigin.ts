/**
 * determineCrossOrigin —— 跨域判定（对照 pixi.js 27380-27409 行）
 *
 * 原版用 node url 库解析；此处用 URL API 等价实现。
 */
export function determineCrossOrigin(url: string, loc: Location = window.location): string {
  // data: 与 javascript: 视为同源
  if (url.indexOf('data:') === 0) {
    return ''
  }

  const parsed = new URL(url, loc.href)

  const samePort = (!parsed.port && loc.port === '') || parsed.port === loc.port

  if (parsed.hostname !== loc.hostname || !samePort || parsed.protocol !== loc.protocol) {
    return 'anonymous'
  }

  return ''
}