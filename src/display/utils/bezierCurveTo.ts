/**
 * bezierCurveTo —— 贝塞尔曲线采样（对照 pixi.js 12307-12333 行）
 *
 * 20 段采样，向 path 追加曲线点。
 */
export function bezierCurveTo(
  fromX: number,
  fromY: number,
  cpX: number,
  cpY: number,
  cpX2: number,
  cpY2: number,
  toX: number,
  toY: number,
  path: number[] = [],
): number[] {
  const n = 20
  let dt = 0
  let dt2 = 0
  let dt3 = 0
  let t2 = 0
  let t3 = 0

  path.push(fromX, fromY)

  for (let i = 1, j = 0; i <= n; ++i) {
    j = i / n

    dt = 1 - j
    dt2 = dt * dt
    dt3 = dt2 * dt

    t2 = j * j
    t3 = t2 * j

    path.push(
      dt3 * fromX + 3 * dt2 * j * cpX + 3 * dt * t2 * cpX2 + t3 * toX,
      dt3 * fromY + 3 * dt2 * j * cpY + 3 * dt * t2 * cpY2 + t3 * toY,
    )
  }

  return path
}