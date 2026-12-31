/**
 * PIXI.settings —— 全局可配置项（对照 pixi.js 20418-20624 行）
 *
 * MV 会写入 PIXI.settings.GC_MODE 等；对象属性均可变。
 */
import { canUploadSameBuffer } from './utils/canUploadSameBuffer'
import { maxRecommendedTextures } from './utils/maxRecommendedTextures'

export const settings = {
  /** 目标每毫秒帧数 */
  TARGET_FPMS: 0.06,

  /** WebGL 默认尝试 mipmap（仅 2 的幂纹理成功） */
  MIPMAP_TEXTURES: true,

  /** 渲染器默认分辨率 / devicePixelRatio */
  RESOLUTION: 1,

  /** 滤镜默认分辨率 */
  FILTER_RESOLUTION: 1,

  /** 设备支持的最大纹理数（移动端降为 4） */
  SPRITE_MAX_TEXTURES: maxRecommendedTextures(32),

  /** 默认精灵批处理大小 */
  SPRITE_BATCH_SIZE: 4096,

  /** retina 资源前缀 */
  RETINA_PREFIX: /@([0-9\.]+)x/,

  /** 渲染器默认选项 */
  RENDER_OPTIONS: {
    view: null as HTMLCanvasElement | null,
    antialias: false,
    forceFXAA: false,
    autoResize: false,
    transparent: false,
    backgroundColor: 0x000000,
    clearBeforeRender: true,
    preserveDrawingBuffer: false,
    roundPixels: false,
    width: 800,
    height: 600,
    legacy: false,
  },

  /** 默认变换类型（STATIC） */
  TRANSFORM_MODE: 0,

  /** 默认纹理 GC 模式（AUTO） */
  GC_MODE: 0,

  /** GC 最大空闲帧数 */
  GC_MAX_IDLE: 60 * 60,

  /** GC 最大检查计数 */
  GC_MAX_CHECK_COUNT: 60 * 10,

  /** 默认环绕模式（CLAMP） */
  WRAP_MODE: 0,

  /** 默认缩放模式（LINEAR） */
  SCALE_MODE: 0,

  /** 顶点 shader 默认精度 */
  PRECISION_VERTEX: 'highp',

  /** 片元 shader 默认精度 */
  PRECISION_FRAGMENT: 'mediump',

  /** 是否可在单帧内多次上传同一缓冲（iOS 禁用） */
  CAN_UPLOAD_SAME_BUFFER: canUploadSameBuffer(),
}