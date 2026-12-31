/**
 * PIXI ↔ cocos2d 变换桥接（纯函数，不依赖 cc）
 *
 * 坐标系约定：
 * - PIXI/MV：y 向下，原点左上；
 * - cocos2d：y 向上，原点左下；CanvasContextWrapper.setTransform 负责翻转：
 *   ctx.setTransform(a*sx, -b*sy, -c*sx, d*sy, offsetX + tx*sx, realOffsetY - ty*sy)
 *   其中 realOffsetY = 被包装 context 的 canvas.height + offsetY。
 *
 * 精灵桥接推导（cc.Sprite.CanvasRenderCmd.rendering 在局部 (0,-h) 处画 w×h 图像）：
 * 设 PIXI 局部目标偏移 (dx,dy)、帧高 h、renderer.resolution=res、canvas 高 H，
 * 注入 cc 的 _worldTransform 应为：
 *   a' = res*a, b' = -res*b, c' = -res*c, d' = res*d
 *   tx' = res*(tx + a*dx + c*(h+dy))
 *   ty' = H - res*(ty + b*dx + d*(h+dy))
 * 即可使 cc 绘制结果与 PIXI CanvasSpriteRenderer 逐像素一致（无旋转/裁剪情形；
 * 旋转补偿由 API 层先行追加到 worldTransform，裁剪折算进 dx/dy）。
 */
import type { MatrixLike } from '../RenderBackend'

/**
 * Y 坐标翻转：PIXI（y 向下）↔ cocos2d（y 向上）
 */
export function flipY(y: number, height: number): number {
  return height - y
}

/**
 * 世界矩阵 y 翻转（无局部偏移的通用情形）
 *
 * cc 世界矩阵 → PIXI 世界矩阵（或反向，二者互逆）：
 *   {a, -b, -c, d, tx, H - ty}
 */
export function flipMatrixY(m: MatrixLike, height: number): MatrixLike {
  return {
    a: m.a,
    b: -m.b,
    c: -m.c,
    d: m.d,
    tx: m.tx,
    ty: height - m.ty,
  }
}

/**
 * PIXI 精灵绘制状态 → cc.Sprite.CanvasRenderCmd._worldTransform
 *
 * @param wt PIXI 世界矩阵（旋转补偿已完成）
 * @param dx PIXI 局部目标偏移 x（anchor/trim 已折算，未乘 resolution）
 * @param dy PIXI 局部目标偏移 y
 * @param frameHeight 纹理帧高（未乘 resolution）
 * @param resolution renderer.resolution
 * @param canvasHeight 被绘制 context 的 canvas 高度（临时 canvas 以其自身高度为准）
 */
export function pixiToCcSpriteMatrix(
  wt: MatrixLike,
  dx: number,
  dy: number,
  frameHeight: number,
  resolution: number,
  canvasHeight: number,
): MatrixLike {
  const res = resolution

  return {
    a: res * wt.a,
    b: -res * wt.b,
    c: -res * wt.c,
    d: res * wt.d,
    tx: res * (wt.tx + wt.a * dx + wt.c * (frameHeight + dy)),
    ty: canvasHeight - res * (wt.ty + wt.b * dx + wt.d * (frameHeight + dy)),
  }
}