/**
 * Canvas 精灵绘制：直驱 cc.Sprite.CanvasRenderCmd.rendering
 *
 * 设计要点：
 * - 不走 cc 节点 setter/visit 管线（避免依赖 cc.renderer 脏标记与主循环），
 *   直接配置节点字段与渲染命令字段后调用 rendering(wrapper, 1, 1)；
 * - 强制使用 CanvasRenderCmd（与 cc._renderType 无关）：WebGL 模式下
 *   cc.Sprite 默认创建 WebGLRenderCmd（无 rendering 方法），这里显式替换；
 * - wrapper 按 ctx 缓存（MV WindowLayer 会运行时替换 renderer.context 到临时 canvas），
 *   每次绘制前 resetCache() 同步外部改写的 2D 状态并重算 _realOffsetY；
 * - 变换桥接见 transform.ts（y 翻转 + anchor/分辨率折算）。
 */
import type { SpriteDrawState } from '../RenderBackend'
import { getCc } from './cc-access'
import type { CcCanvasContextWrapper, CcSprite, CcSpriteCanvasRenderCmd, CcTexture2D } from './cc-access'
import { pixiToCcSpriteMatrix } from './transform'

let proxySprite: CcSprite | null = null
let proxyCmd: CcSpriteCanvasRenderCmd | null = null

const wrapperCache = new WeakMap<CanvasRenderingContext2D, CcCanvasContextWrapper>()
const textureCache = new WeakMap<CanvasImageSource, CcTexture2D>()

/** 创建/复用精灵代理（强制 CanvasRenderCmd） */
function ensureProxy(): CcSpriteCanvasRenderCmd {
  const cc = getCc()

  if (!proxyCmd) {
    proxySprite = new cc.Sprite()
    proxyCmd = new cc.Sprite.CanvasRenderCmd(proxySprite)
    proxySprite._renderCmd = proxyCmd
  }

  return proxyCmd
}

/**
 * 绘制精灵（PIXI 语义由 API 层计算，此处仅做 cc 桥接）
 */
export function drawSpriteCanvas(ctx: CanvasRenderingContext2D, state: SpriteDrawState): void {
  const cc = getCc()
  const cmd = ensureProxy()
  const node = cmd._node as CcSprite

  // 纹理：Canvas 版持元素引用；WebGL 版 initWithElement 不触发上传（仅设 _htmlElementObj）
  let tex = textureCache.get(state.source)

  if (!tex) {
    tex = new cc.Texture2D()
    tex.initWithElement(state.source)
    textureCache.set(state.source, tex)
  }

  const baseRes = state.baseResolution
  const fw = state.frameWidth
  const fh = state.frameHeight

  // 节点字段（rendering 直接读取；不经 setter，避免 cc.renderer 依赖）
  node._texture = tex
  node._rect.width = fw
  node._rect.height = fh
  node._offsetPosition.x = 0
  node._offsetPosition.y = 0
  node._contentSize.width = fw
  node._contentSize.height = fh
  node._flippedX = false
  node._flippedY = false

  // 渲染命令字段
  cmd._textureToRender = tex
  cmd._colorized = false
  cmd._textureCoord.renderX = state.frameX * baseRes
  cmd._textureCoord.renderY = state.frameY * baseRes
  cmd._textureCoord.width = fw * baseRes
  cmd._textureCoord.height = fh * baseRes
  cmd._textureCoord.validRect = true
  cmd._displayedOpacity = state.alpha * 255
  // cc 自带 blend 映射仅 4 种，直接注入 PIXI 映射串（multiply/screen 等）
  cmd._blendFuncStr = state.blendMode

  // PIXI roundPixels 语义：wt.tx/ty*res 与 dx/dy 取整
  let wt = state.worldTransform
  let dx = state.dx
  let dy = state.dy
  const res = state.resolution

  if (state.roundPixels) {
    dx = dx | 0
    dy = dy | 0
    wt = { ...wt, tx: ((wt.tx * res) | 0) / res, ty: ((wt.ty * res) | 0) / res }
  }

  cmd._worldTransform = pixiToCcSpriteMatrix(wt, dx, dy, fh, res, ctx.canvas.height)

  // wrapper：按 ctx 缓存；resetCache 同步外部状态并重算 _realOffsetY（临时 canvas 以其自身高度为准）
  let wrapper = wrapperCache.get(ctx)

  if (!wrapper) {
    wrapper = new cc.CanvasContextWrapper(ctx)
    wrapperCache.set(ctx, wrapper)
  }
  wrapper.resetCache()

  cmd.rendering(wrapper, 1, 1)
}