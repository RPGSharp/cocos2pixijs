/**
 * PIXI v4 常量（对照 pixi.js 4.5.4 const 模块，8259-8590 行）
 *
 * 这些常量是社区插件依赖的稳定语义面，数值必须与原版完全一致。
 */

/** 版本号（语义基准） */
export const VERSION = '4.5.4'

/** 两倍圆周率 */
export const PI_2 = Math.PI * 2

/** 弧度转角度系数 */
export const RAD_TO_DEG = 180 / Math.PI

/** 角度转弧度系数 */
export const DEG_TO_RAD = Math.PI / 180

/** 渲染器类型 */
export const RENDERER_TYPE = {
  UNKNOWN: 0,
  WEBGL: 1,
  CANVAS: 2,
} as const

/**
 * 混合模式。
 * 注意：WebGL 渲染器原生仅支持 NORMAL/ADD/MULTIPLY/SCREEN，
 * OVERLAY/HARD_LIGHT 等由 pixi-picture 插件以自定义 shader 实现。
 * NPM = non-premultiplied（非预乘 alpha）变体。
 */
export const BLEND_MODES = {
  NORMAL: 0,
  ADD: 1,
  MULTIPLY: 2,
  SCREEN: 3,
  OVERLAY: 4,
  DARKEN: 5,
  LIGHTEN: 6,
  COLOR_DODGE: 7,
  COLOR_BURN: 8,
  HARD_LIGHT: 9,
  SOFT_LIGHT: 10,
  DIFFERENCE: 11,
  EXCLUSION: 12,
  HUE: 13,
  SATURATION: 14,
  COLOR: 15,
  LUMINOSITY: 16,
  NORMAL_NPM: 17,
  ADD_NPM: 18,
  SCREEN_NPM: 19,
} as const

/** WebGL 绘制模式 */
export const DRAW_MODES = {
  POINTS: 0,
  LINES: 1,
  LINE_LOOP: 2,
  LINE_STRIP: 3,
  TRIANGLES: 4,
  TRIANGLE_STRIP: 5,
  TRIANGLE_FAN: 6,
} as const

/** 缩放模式：LINEAR 平滑 / NEAREST 像素化 */
export const SCALE_MODES = {
  LINEAR: 0,
  NEAREST: 1,
} as const

/** 环绕模式（仅 WebGL；非 2 的幂纹理强制 CLAMP） */
export const WRAP_MODES = {
  CLAMP: 0,
  REPEAT: 1,
  MIRRORED_REPEAT: 2,
} as const

/** 纹理 GC 模式：AUTO 自动 / MANUAL 手动 */
export const GC_MODES = {
  AUTO: 0,
  MANUAL: 1,
} as const

/** 图片扩展名正则 */
export const URL_FILE_EXTENSION = /\.(\w{3,4})(?:$|\?|#)/i

/** data URI 正则 */
export const DATA_URI = /^\s*data:(?:([\w-]+)\/([\w+.-]+))?(?:;(charset=[\w-]+|base64))?,(.*)/i

/** SVG 尺寸正则 */
export const SVG_SIZE = /<svg[^>]*(?:\s(width|height)=('|")(\d*(?:\.\d+)?)(?:px)?('|"))[^>]*(?:\s(width|height)=('|")(\d*(?:\.\d+)?)(?:px)?('|"))[^>]*>/i

/** 形状类型（避免 instanceof 检查） */
export const SHAPES = {
  POLY: 0,
  RECT: 1,
  CIRC: 2,
  ELIP: 3,
  RREC: 4,
} as const

/** shader 浮点精度 */
export const PRECISION = {
  LOW: 'lowp',
  MEDIUM: 'mediump',
  HIGH: 'highp',
} as const

/** 变换类型：STATIC 带版本缓存 / DYNAMIC 每帧重算 */
export const TRANSFORM_MODE = {
  STATIC: 0,
  DYNAMIC: 1,
} as const

/** 文本渐变类型 */
export const TEXT_GRADIENT = {
  LINEAR_VERTICAL: 0,
  LINEAR_HORIZONTAL: 1,
} as const

/** ticker 更新优先级 */
export const UPDATE_PRIORITY = {
  INTERACTION: 50,
  HIGH: 25,
  NORMAL: 0,
  LOW: -25,
  UTILITY: -50,
} as const