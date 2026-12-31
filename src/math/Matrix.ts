/**
 * PIXI.Matrix —— 2D 仿射矩阵（对照 pixi.js 14063-14565 行）
 *
 * | a | b | tx |
 * | c | d | ty |
 * | 0 | 0 | 1  |
 *
 * 关键语义（易错）：
 * - toArray(true) 仅做列主序 [a,b,0,c,d,0,tx,ty,1]，不翻 Y；
 * - copy(target) 方向是「从 this 拷贝到 target」，返回 target；
 * - IDENTITY/TEMP_MATRIX 是静态 getter，每次返回新实例。
 */
import { Point } from './Point'
import type { Point as PointType } from './Point'

/** 可被 Matrix.decompose 写入的变换结构（避免 math↔display 循环依赖） */
export interface DecomposableTransform {
  rotation: number
  skew: { x: number; y: number }
  scale: { x: number; y: number }
  position: { x: number; y: number }
}

/** Matrix 实例形状 */
export interface Matrix {
  a: number
  b: number
  c: number
  d: number
  tx: number
  ty: number
  array: Float32Array | null
  fromArray(array: number[]): void
  set(a: number, b: number, c: number, d: number, tx: number, ty: number): Matrix
  toArray(transpose?: boolean, out?: Float32Array): Float32Array
  apply(pos: PointType, newPos?: PointType): PointType
  applyInverse(pos: PointType, newPos?: PointType): PointType
  translate(x: number, y: number): Matrix
  scale(x: number, y: number): Matrix
  rotate(angle: number): Matrix
  append(matrix: Matrix): Matrix
  setTransform(
    x: number,
    y: number,
    pivotX: number,
    pivotY: number,
    scaleX: number,
    scaleY: number,
    rotation: number,
    skewX: number,
    skewY: number,
  ): Matrix
  prepend(matrix: Matrix): Matrix
  decompose(transform: DecomposableTransform): DecomposableTransform
  invert(): Matrix
  identity(): Matrix
  clone(): Matrix
  /** 从 this 拷贝到 target，返回 target（注意方向） */
  copy(target: Matrix): Matrix
}

/** 构造器：可 new 可 .call；IDENTITY/TEMP_MATRIX 每次返回新实例 */
export interface MatrixConstructor {
  new (a?: number, b?: number, c?: number, d?: number, tx?: number, ty?: number): Matrix
  (a?: number, b?: number, c?: number, d?: number, tx?: number, ty?: number): void
  prototype: Matrix
  readonly IDENTITY: Matrix
  readonly TEMP_MATRIX: Matrix
}

export const Matrix = function (
  this: Matrix,
  a = 1,
  b = 0,
  c = 0,
  d = 1,
  tx = 0,
  ty = 0,
) {
  this.a = a
  this.b = b
  this.c = c
  this.d = d
  this.tx = tx
  this.ty = ty
  this.array = null
} as MatrixConstructor

Matrix.prototype.fromArray = function (this: Matrix, array: number[]): void {
  this.a = array[0]
  this.b = array[1]
  this.c = array[3]
  this.d = array[4]
  this.tx = array[2]
  this.ty = array[5]
}

Matrix.prototype.set = function (
  this: Matrix,
  a: number,
  b: number,
  c: number,
  d: number,
  tx: number,
  ty: number,
): Matrix {
  this.a = a
  this.b = b
  this.c = c
  this.d = d
  this.tx = tx
  this.ty = ty

  return this
}

Matrix.prototype.toArray = function (this: Matrix, transpose?: boolean, out?: Float32Array): Float32Array {
  if (!this.array) {
    this.array = new Float32Array(9)
  }

  const array = out || this.array

  if (transpose) {
    // 列主序（GLSL mat3 上传用），不翻 Y
    array[0] = this.a
    array[1] = this.b
    array[2] = 0
    array[3] = this.c
    array[4] = this.d
    array[5] = 0
    array[6] = this.tx
    array[7] = this.ty
    array[8] = 1
  } else {
    array[0] = this.a
    array[1] = this.c
    array[2] = this.tx
    array[3] = this.b
    array[4] = this.d
    array[5] = this.ty
    array[6] = 0
    array[7] = 0
    array[8] = 1
  }

  return array
}

Matrix.prototype.apply = function (this: Matrix, pos: PointType, newPos?: PointType): PointType {
  newPos = newPos || new Point()

  const x = pos.x
  const y = pos.y

  newPos.x = this.a * x + this.c * y + this.tx
  newPos.y = this.b * x + this.d * y + this.ty

  return newPos
}

Matrix.prototype.applyInverse = function (this: Matrix, pos: PointType, newPos?: PointType): PointType {
  newPos = newPos || new Point()

  const id = 1 / (this.a * this.d + this.c * -this.b)

  const x = pos.x
  const y = pos.y

  newPos.x = this.d * id * x + -this.c * id * y + (this.ty * this.c - this.tx * this.d) * id
  newPos.y = this.a * id * y + -this.b * id * x + (-this.ty * this.a + this.tx * this.b) * id

  return newPos
}

Matrix.prototype.translate = function (this: Matrix, x: number, y: number): Matrix {
  this.tx += x
  this.ty += y

  return this
}

Matrix.prototype.scale = function (this: Matrix, x: number, y: number): Matrix {
  this.a *= x
  this.d *= y
  this.c *= x
  this.b *= y
  this.tx *= x
  this.ty *= y

  return this
}

Matrix.prototype.rotate = function (this: Matrix, angle: number): Matrix {
  const cos = Math.cos(angle)
  const sin = Math.sin(angle)

  const a1 = this.a
  const c1 = this.c
  const tx1 = this.tx

  this.a = a1 * cos - this.b * sin
  this.b = a1 * sin + this.b * cos
  this.c = c1 * cos - this.d * sin
  this.d = c1 * sin + this.d * cos
  this.tx = tx1 * cos - this.ty * sin
  this.ty = tx1 * sin + this.ty * cos

  return this
}

Matrix.prototype.append = function (this: Matrix, matrix: Matrix): Matrix {
  const a1 = this.a
  const b1 = this.b
  const c1 = this.c
  const d1 = this.d

  this.a = matrix.a * a1 + matrix.b * c1
  this.b = matrix.a * b1 + matrix.b * d1
  this.c = matrix.c * a1 + matrix.d * c1
  this.d = matrix.c * b1 + matrix.d * d1

  this.tx = matrix.tx * a1 + matrix.ty * c1 + this.tx
  this.ty = matrix.tx * b1 + matrix.ty * d1 + this.ty

  return this
}

Matrix.prototype.setTransform = function (
  this: Matrix,
  x: number,
  y: number,
  pivotX: number,
  pivotY: number,
  scaleX: number,
  scaleY: number,
  rotation: number,
  skewX: number,
  skewY: number,
): Matrix {
  const sr = Math.sin(rotation)
  const cr = Math.cos(rotation)
  const cy = Math.cos(skewY)
  const sy = Math.sin(skewY)
  const nsx = -Math.sin(skewX)
  const cx = Math.cos(skewX)

  const a = cr * scaleX
  const b = sr * scaleX
  const c = -sr * scaleY
  const d = cr * scaleY

  this.a = cy * a + sy * c
  this.b = cy * b + sy * d
  this.c = nsx * a + cx * c
  this.d = nsx * b + cx * d

  this.tx = x + (pivotX * a + pivotY * c)
  this.ty = y + (pivotX * b + pivotY * d)

  return this
}

Matrix.prototype.prepend = function (this: Matrix, matrix: Matrix): Matrix {
  const tx1 = this.tx

  if (matrix.a !== 1 || matrix.b !== 0 || matrix.c !== 0 || matrix.d !== 1) {
    const a1 = this.a
    const c1 = this.c

    this.a = a1 * matrix.a + this.b * matrix.c
    this.b = a1 * matrix.b + this.b * matrix.d
    this.c = c1 * matrix.a + this.d * matrix.c
    this.d = c1 * matrix.b + this.d * matrix.d
  }

  this.tx = tx1 * matrix.a + this.ty * matrix.c + matrix.tx
  this.ty = tx1 * matrix.b + this.ty * matrix.d + matrix.ty

  return this
}

Matrix.prototype.decompose = function (this: Matrix, transform: DecomposableTransform): DecomposableTransform {
  const a = this.a
  const b = this.b
  const c = this.c
  const d = this.d

  const skewX = -Math.atan2(-c, d)
  const skewY = Math.atan2(b, a)

  const delta = Math.abs(skewX + skewY)

  if (delta < 0.00001) {
    transform.rotation = skewY

    if (a < 0 && d >= 0) {
      transform.rotation += transform.rotation <= 0 ? Math.PI : -Math.PI
    }

    transform.skew.x = transform.skew.y = 0
  } else {
    transform.skew.x = skewX
    transform.skew.y = skewY
  }

  // 缩放
  transform.scale.x = Math.sqrt(a * a + b * b)
  transform.scale.y = Math.sqrt(c * c + d * d)

  // 位置
  transform.position.x = this.tx
  transform.position.y = this.ty

  return transform
}

Matrix.prototype.invert = function (this: Matrix): Matrix {
  const a1 = this.a
  const b1 = this.b
  const c1 = this.c
  const d1 = this.d
  const tx1 = this.tx
  const n = a1 * d1 - b1 * c1

  this.a = d1 / n
  this.b = -b1 / n
  this.c = -c1 / n
  this.d = a1 / n
  this.tx = (c1 * this.ty - d1 * tx1) / n
  this.ty = -(a1 * this.ty - b1 * tx1) / n

  return this
}

Matrix.prototype.identity = function (this: Matrix): Matrix {
  this.a = 1
  this.b = 0
  this.c = 0
  this.d = 1
  this.tx = 0
  this.ty = 0

  return this
}

Matrix.prototype.clone = function (this: Matrix): Matrix {
  const matrix = new Matrix()

  matrix.a = this.a
  matrix.b = this.b
  matrix.c = this.c
  matrix.d = this.d
  matrix.tx = this.tx
  matrix.ty = this.ty

  return matrix
}

Matrix.prototype.copy = function (this: Matrix, target: Matrix): Matrix {
  // 注意方向：从 this 拷贝到 target（MV WindowLayer 依赖此语义）
  target.a = this.a
  target.b = this.b
  target.c = this.c
  target.d = this.d
  target.tx = this.tx
  target.ty = this.ty

  return target
}

// 静态 getter：每次返回新实例（与原版一致，pixi-tilemap GraphicsLayer 依赖）
Object.defineProperty(Matrix, 'IDENTITY', {
  enumerable: true,
  configurable: true,
  get(): Matrix {
    return new Matrix()
  },
})

Object.defineProperty(Matrix, 'TEMP_MATRIX', {
  enumerable: true,
  configurable: true,
  get(): Matrix {
    return new Matrix()
  },
})