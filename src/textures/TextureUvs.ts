/**
 * PIXI.TextureUvs —— 纹理 UV 缓存（对照 pixi.js 26170-26251 行）
 *
 * pixi-picture 的 _renderSprite 直接读取 x0..y3；
 * uvsUint32 供批处理打包使用。
 */
import { GroupD8 } from '../math/GroupD8'
import type { Rectangle as RectangleType } from '../geometry/Rectangle'

export interface TextureUvs {
  x0: number
  y0: number
  x1: number
  y1: number
  x2: number
  y2: number
  x3: number
  y3: number
  uvsUint32: Uint32Array
  set(frame: RectangleType, baseFrame: { width: number; height: number }, rotate: number): void
}

export interface TextureUvsConstructor {
  new (): TextureUvs
  (): void
  prototype: TextureUvs
}

export const TextureUvs = function (this: TextureUvs) {
  this.x0 = 0
  this.y0 = 0

  this.x1 = 1
  this.y1 = 0

  this.x2 = 1
  this.y2 = 1

  this.x3 = 0
  this.y3 = 1

  this.uvsUint32 = new Uint32Array(4)
} as TextureUvsConstructor

TextureUvs.prototype.set = function (
  this: TextureUvs,
  frame: RectangleType,
  baseFrame: { width: number; height: number },
  rotate: number,
): void {
  const tw = baseFrame.width
  const th = baseFrame.height

  if (rotate) {
    // 宽高的一半除以 baseFrame 尺寸
    const w2 = frame.width / 2 / tw
    const h2 = frame.height / 2 / th

    // 中心坐标
    const cX = frame.x / tw + w2
    const cY = frame.y / th + h2

    rotate = GroupD8.add(rotate, GroupD8.NW) // NW 为左上角
    this.x0 = cX + w2 * GroupD8.uX(rotate)
    this.y0 = cY + h2 * GroupD8.uY(rotate)

    rotate = GroupD8.add(rotate, 2) // 顺时针 90°
    this.x1 = cX + w2 * GroupD8.uX(rotate)
    this.y1 = cY + h2 * GroupD8.uY(rotate)

    rotate = GroupD8.add(rotate, 2)
    this.x2 = cX + w2 * GroupD8.uX(rotate)
    this.y2 = cY + h2 * GroupD8.uY(rotate)

    rotate = GroupD8.add(rotate, 2)
    this.x3 = cX + w2 * GroupD8.uX(rotate)
    this.y3 = cY + h2 * GroupD8.uY(rotate)
  } else {
    this.x0 = frame.x / tw
    this.y0 = frame.y / th

    this.x1 = (frame.x + frame.width) / tw
    this.y1 = frame.y / th

    this.x2 = (frame.x + frame.width) / tw
    this.y2 = (frame.y + frame.height) / th

    this.x3 = frame.x / tw
    this.y3 = (frame.y + frame.height) / th
  }

  this.uvsUint32[0] = (((this.y0 * 65535) & 0xffff) << 16) | ((this.x0 * 65535) & 0xffff)
  this.uvsUint32[1] = (((this.y1 * 65535) & 0xffff) << 16) | ((this.x1 * 65535) & 0xffff)
  this.uvsUint32[2] = (((this.y2 * 65535) & 0xffff) << 16) | ((this.x2 * 65535) & 0xffff)
  this.uvsUint32[3] = (((this.y3 * 65535) & 0xffff) << 16) | ((this.x3 * 65535) & 0xffff)
}