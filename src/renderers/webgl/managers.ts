/**
 * WebGL 管理器桶导出
 *
 * M9 起完整实现拆分至独立文件（FilterManager/MaskManager/StencilManager），
 * 本文件保留原导入路径，WebGLRenderer 等消费方无需改动。
 */
export { FilterManager } from './FilterManager'
export type { FilterState, FilterData } from './FilterManager'
export { MaskManager } from './MaskManager'
export type { MaskData } from './MaskManager'
export { StencilManager } from './StencilManager'