/**
 * 渲染后端接口（双层架构的后端抽象）
 *
 * 兼容层（API 层）保留 PIXI v4 语义并拥有渲染编排；
 * 后端负责实际绘制与 GPU 资源原语。首个实现为 cocos2d（src/backend/cocos2d/）。
 * 升级/替换后端只需实现本接口，API 层零改动。
 *
 * 注意：保留库（pixi-tilemap/pixi-picture）的原生 GL 通道直接在 renderer.gl 上运行，
 * 属于稳定契约面，不经过本接口；后端必须与其共享同一 GL 上下文并协调状态缓存。
 */

/** 仿射矩阵（PIXI.Matrix 的结构子集） */
export interface MatrixLike {
  a: number
  b: number
  c: number
  d: number
  tx: number
  ty: number
}

/**
 * 精灵绘制状态（由 API 层按 PIXI CanvasSpriteRenderer 语义计算）
 *
 * worldTransform 为 PIXI 世界矩阵（y 向下，旋转补偿已完成）；
 * dx/dy 为 PIXI 局部目标偏移（anchor/trim 已折算，未乘 resolution）。
 */
export interface SpriteDrawState {
  /** 纹理源（baseTexture.source 或染色后的 canvas） */
  source: CanvasImageSource
  /** 纹理帧（texture._frame） */
  frameX: number
  frameY: number
  frameWidth: number
  frameHeight: number
  /** baseTexture.resolution */
  baseResolution: number
  /** PIXI 世界矩阵 */
  worldTransform: MatrixLike
  /** PIXI 局部目标偏移 */
  dx: number
  dy: number
  /** renderer.resolution */
  resolution: number
  /** worldAlpha（0-1） */
  alpha: number
  /** canvas globalCompositeOperation（PIXI 混合映射串） */
  blendMode: string
  /** 像素取整 */
  roundPixels: boolean
}

/** 离屏渲染目标句柄 */
export interface RenderTargetHandle {
  framebuffer: WebGLFramebuffer
  texture: WebGLTexture
  /** 释放 GPU 资源 */
  dispose(): void
}

/** 渲染后端接口 */
export interface RenderBackend {
  /** 后端名称 */
  readonly name: string

  /** Canvas 模式初始化（不启动宿主引擎主循环） */
  initCanvas(view: HTMLCanvasElement): void

  /** WebGL 模式挂载（gl 由 API 层渲染器创建，后端共享） */
  attachWebGL(gl: WebGLRenderingContext, view: HTMLCanvasElement): void

  /** Canvas 精灵绘制（ctx 可能被 MV 运行时替换到临时 canvas） */
  drawSprite(ctx: CanvasRenderingContext2D, state: SpriteDrawState): void

  /** 编译链接着色器，返回原生 program（precision 由后端注入） */
  compileProgram(gl: WebGLRenderingContext, vertexSrc: string, fragmentSrc: string): WebGLProgram

  /** 上传纹理（默认预乘 alpha，与 PIXI 一致），返回原生纹理句柄 */
  uploadTexture(gl: WebGLRenderingContext, source: TexImageSource): WebGLTexture

  /** 重上传纹理（源内容/尺寸变化后） */
  refreshTexture(gl: WebGLRenderingContext, source: TexImageSource): WebGLTexture

  /** 创建离屏渲染目标（精确尺寸，非 POT 填充） */
  createRenderTarget(gl: WebGLRenderingContext, width: number, height: number): RenderTargetHandle

  /** 裸 GL 调用后同步宿主引擎状态缓存 */
  syncStateCache(): void
}