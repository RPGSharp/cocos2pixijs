/**
 * getMaxBlurKernelSize —— 按 GL 能力取最大模糊核（对照 pixi.js 32575-32589 行）
 *
 * 内部模块，不进 PIXI 导出面。
 * 从 15 起每次减 2，直到不超过 MAX_VARYING_VECTORS（varying 槽位限制）。
 */

/** 取当前 GL 上下文支持的最大模糊核尺寸（5/7/9/11/13/15） */
export function getMaxBlurKernelSize(gl: WebGLRenderingContext): number {
  const maxVaryings = gl.getParameter(gl.MAX_VARYING_VECTORS) as number
  let kernelSize = 15

  while (kernelSize > maxVaryings) {
    kernelSize -= 2
  }

  return kernelSize
}