/**
 * 渲染器结构化类型（避免 display ↔ renderers 循环依赖）
 *
 * 仅声明 display 遍历所需的最小渲染器契约；
 * 完整渲染器在 M6（Canvas）/M7（WebGL）实现。
 */

/** Canvas 渲染器最小契约 */
export interface CanvasRendererLike {
  maskManager: {
    pushMask(mask: unknown): void
    popMask(renderer: unknown): void
  }
  plugins: Record<string, { render(target: unknown): void }>
}

/** WebGL 渲染器最小契约 */
export interface WebGLRendererLike {
  flush(): void
  filterManager: {
    pushFilter(target: unknown, filters: unknown[]): void
    popFilter(): void
  }
  maskManager: {
    pushMask(target: unknown, mask: unknown): void
    popMask(target: unknown, mask: unknown): void
  }
  plugins: Record<string, { render(target: unknown): void }>
  setObjectRenderer(renderer: unknown): void
}