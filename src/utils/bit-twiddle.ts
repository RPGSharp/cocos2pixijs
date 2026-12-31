/**
 * bit-twiddle 位运算工具（对照 pixi.js 1690-1803 行，移植常用子集）
 */

/** 是否为 2 的幂 */
export function isPow2(v: number): boolean {
  return !(v & (v - 1)) && !!v
}

/** 向上取整到 2 的幂 */
export function nextPow2(v: number): number {
  v += v === 0 ? 1 : 0
  --v
  v |= v >>> 1
  v |= v >>> 2
  v |= v >>> 4
  v |= v >>> 8
  v |= v >>> 16

  return v + 1
}

/** 向下取整到 2 的幂 */
export function prevPow2(v: number): number {
  v |= v >>> 1
  v |= v >>> 2
  v |= v >>> 4
  v |= v >>> 8
  v |= v >>> 16

  return v - (v >>> 1)
}

/** log2 */
export function log2(v: number): number {
  let r: number
  let shift: number

  r = (v > 0xffff ? 1 : 0) << 4
  v >>>= r
  shift = (v > 0xff ? 1 : 0) << 3
  v >>>= shift
  r |= shift
  shift = (v > 0xf ? 1 : 0) << 2
  v >>>= shift
  r |= shift
  shift = (v > 0x3 ? 1 : 0) << 1
  v >>>= shift
  r |= shift

  return r | (v >> 1)
}

/** 统计二进制位数 */
export function popCount(v: number): number {
  v = v - ((v >>> 1) & 0x55555555)
  v = (v & 0x33333333) + ((v >>> 2) & 0x33333333)

  return (((v + (v >>> 4)) & 0xf0f0f0f) * 0x1010101) >>> 24
}

/** 统计末尾 0 的个数 */
export function countTrailingZeros(v: number): number {
  let c = 32

  v &= -v
  if (v) c--
  if (v & 0x0000ffff) c -= 16
  if (v & 0x00ff00ff) c -= 8
  if (v & 0x0f0f0f0f) c -= 4
  if (v & 0x33333333) c -= 2
  if (v & 0x55555555) c -= 1

  return c
}