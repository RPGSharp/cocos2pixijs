/**
 * PIXI.GroupD8 —— 二面体群 D8（对照 pixi.js 13857-14034 行）
 *
 * 用于纹理打包旋转补偿。旋转：0°(0)/90°(2)/180°(4)/270°(6)；
 * 镜像：垂直(8)/主对角线(10)/水平(12)/副对角线(14)。
 */
import { Matrix } from './Matrix'
import type { Matrix as MatrixType } from './Matrix'

// D8 群的 16 个元素对应的基向量（u 轴 / v 轴）
const ux = [1, 1, 0, -1, -1, -1, 0, 1, 1, 1, 0, -1, -1, -1, 0, 1]
const uy = [0, 1, 1, 1, 0, -1, -1, -1, 0, 1, 1, 1, 0, -1, -1, -1]
const vx = [0, -1, -1, -1, 0, 1, 1, 1, 0, 1, 1, 1, 0, -1, -1, -1]
const vy = [1, 1, 0, -1, -1, -1, 0, 1, -1, -1, 0, 1, 1, 1, 0, -1]

const tempMatrices: MatrixType[] = []
const mul: number[][] = []

function signum(x: number): number {
  if (x < 0) return -1
  if (x > 0) return 1

  return 0
}

// 初始化群乘法表与临时矩阵
function init(): void {
  for (let i = 0; i < 16; i++) {
    const row: number[] = []

    mul.push(row)

    for (let j = 0; j < 16; j++) {
      const _ux = signum(ux[i] * ux[j] + vx[i] * uy[j])
      const _uy = signum(uy[i] * ux[j] + vy[i] * uy[j])
      const _vx = signum(ux[i] * vx[j] + vx[i] * vy[j])
      const _vy = signum(uy[i] * vx[j] + vy[i] * vy[j])

      for (let k = 0; k < 16; k++) {
        if (ux[k] === _ux && uy[k] === _uy && vx[k] === _vx && vy[k] === _vy) {
          row.push(k)
          break
        }
      }
    }
  }

  for (let i = 0; i < 16; i++) {
    const mat = new Matrix()

    mat.set(ux[i], uy[i], vx[i], vy[i], 0, 0)
    tempMatrices.push(mat)
  }
}

init()

/** GroupD8 命名空间 */
export const GroupD8 = {
  E: 0,
  SE: 1,
  S: 2,
  SW: 3,
  W: 4,
  NW: 5,
  N: 6,
  NE: 7,
  MIRROR_VERTICAL: 8,
  MIRROR_HORIZONTAL: 12,

  uX(ind: number): number {
    return ux[ind]
  },
  uY(ind: number): number {
    return uy[ind]
  },
  vX(ind: number): number {
    return vx[ind]
  },
  vY(ind: number): number {
    return vy[ind]
  },

  /** 求逆 */
  inv(rotation: number): number {
    if (rotation & 8) {
      return rotation & 15
    }

    return -rotation & 7
  },

  /** 群乘法（先 second 后 first） */
  add(rotationSecond: number, rotationFirst: number): number {
    return mul[rotationSecond][rotationFirst]
  },

  /** 群减法 */
  sub(rotationSecond: number, rotationFirst: number): number {
    return mul[rotationSecond][GroupD8.inv(rotationFirst)]
  },

  /** 旋转 180°（可交换） */
  rotate180(rotation: number): number {
    return rotation ^ 4
  },

  /** 是否需要交换宽高 */
  isSwapWidthHeight(rotation: number): boolean {
    return (rotation & 3) === 2
  },

  /** 由方向向量取最接近的 8 方向 */
  byDirection(dx: number, dy: number): number {
    if (Math.abs(dx) * 2 <= Math.abs(dy)) {
      if (dy >= 0) return GroupD8.S

      return GroupD8.N
    } else if (Math.abs(dy) * 2 <= Math.abs(dx)) {
      if (dx > 0) return GroupD8.E

      return GroupD8.W
    } else if (dy > 0) {
      if (dx > 0) return GroupD8.SE

      return GroupD8.SW
    } else if (dx > 0) {
      return GroupD8.NE
    }

    return GroupD8.NW
  },

  /** 补偿纹理打包旋转：向矩阵追加 inv(rotation) */
  matrixAppendRotationInv(matrix: MatrixType, rotation: number, tx = 0, ty = 0): void {
    const mat = tempMatrices[GroupD8.inv(rotation)]

    mat.tx = tx
    mat.ty = ty
    matrix.append(mat)
  },
}