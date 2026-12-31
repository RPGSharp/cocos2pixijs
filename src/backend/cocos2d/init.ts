/**
 * cocos2d 最小初始化（不启动主循环、最小 DOM 副作用）
 *
 * 复刻 cc.game.prepare 的前半段（_initRenderer → view → director → winSize），
 * 跳过 _initEvents/_setAnimFrame/_runMainLoop。
 *
 * 关键约束（详见 docs/architecture/cc-integration.md）：
 * - 必须派发 EVENT_RENDERER_INITED，否则 cc.Texture2D 不存在、DrawNode 无绘制方法；
 * - cc.director 必须先于任何 cc.contentScaleFactor() 调用存在；
 * - 不调用 cc.game._initRenderer（它会插入 #Cocos2dGameContainer div 并改 canvas 属性），
 *   改为手动等价初始化；cc.container 复用 canvas 父节点，避免新增 DOM；
 * - EVENT_RENDERER_INITED 监听为一次性（派发后清空），故同一页面只初始化一种渲染模式。
 */
import { getCc } from './cc-access'
import type { CcGlobal } from './cc-access'

let canvasInited = false
let webglInited = false

/** 创建 view/director/winSize（顺序不可反） */
function ensureViewDirector(cc: CcGlobal): void {
  if (!cc.view) {
    cc.view = cc.EGLView._getInstance()
  }
  if (!cc.director) {
    cc.director = cc.Director._getInstance()
    if (cc.director!.setOpenGLView) {
      cc.director!.setOpenGLView(cc.view)
    }
  }
  cc.winSize = cc.director!.getWinSize()
}

/** 公共配置（cc.GLProgram.link 等读取 config.debugMode） */
function setupConfig(cc: CcGlobal, view: HTMLCanvasElement, renderMode: number): void {
  cc.game.config = {
    id: 'GameCanvas',
    renderMode,
    debugMode: 0,
    width: view.width,
    height: view.height,
    frameRate: 60,
    showFPS: false,
  }
  cc._canvas = view
  cc.game.canvas = view
  // 复用 canvas 父节点作为 container（EGLView 构造读取 container.parentNode）
  cc.container = (view.parentNode as HTMLElement) || document.body
  cc._gameDiv = cc.container
}

/**
 * Canvas 模式初始化
 */
export function initCocos2dCanvas(view: HTMLCanvasElement): void {
  const cc = getCc()

  if (canvasInited && cc._canvas === view) {
    return
  }
  if (webglInited) {
    throw new Error('cocos2d 后端已初始化为 WebGL 模式，不能切换 Canvas（EVENT_RENDERER_INITED 为一次性）')
  }

  setupConfig(cc, view, 1)

  cc._renderType = cc.game.RENDER_TYPE_CANVAS
  cc._supportRender = true

  cc._renderContext = new cc.CanvasContextWrapper(view.getContext('2d')!)
  cc.renderer = cc.rendererCanvas

  cc.textureCache._initializingRenderer()
  cc._drawingUtil = cc.DrawingPrimitiveCanvas ? new cc.DrawingPrimitiveCanvas(cc._renderContext) : null

  cc.game._rendererInitialized = true
  // 分水岭：安装 cc.Texture2D（Canvas 版）、Director/DrawNode 方法集等
  cc.game.dispatchEvent(cc.game.EVENT_RENDERER_INITED, true)

  ensureViewDirector(cc)

  canvasInited = true
}

/**
 * WebGL 模式挂载（gl 由 API 层渲染器在 view 上创建，后端共享同一上下文）
 */
export function attachCocos2dWebGL(gl: WebGLRenderingContext, view: HTMLCanvasElement): void {
  const cc = getCc()

  if (webglInited && cc._renderContext === gl) {
    return
  }
  if (canvasInited) {
    throw new Error('cocos2d 后端已初始化为 Canvas 模式，不能切换 WebGL（EVENT_RENDERER_INITED 为一次性）')
  }

  setupConfig(cc, view, 2)

  cc._renderType = cc.game.RENDER_TYPE_WEBGL
  cc._supportRender = true

  cc._renderContext = gl
  cc.webglContext = gl
  // CCGLStateCache/RendererWebGL/CCEGLView 多处直接使用全局 gl
  ;(globalThis as unknown as { gl: WebGLRenderingContext }).gl = gl

  cc.renderer = cc.rendererWebGL
  cc.rendererWebGL.init()

  cc._drawingUtil = cc.DrawingPrimitiveWebGL ? new cc.DrawingPrimitiveWebGL(gl) : null
  cc.textureCache._initializingRenderer()

  cc.glExt = {
    instanced_arrays: gl.getExtension('ANGLE_instanced_arrays'),
    element_uint: gl.getExtension('OES_element_index_uint'),
  }

  cc.game._rendererInitialized = true
  cc.game.dispatchEvent(cc.game.EVENT_RENDERER_INITED, true)

  ensureViewDirector(cc)

  // 默认投影为 3D 透视；置 2D 正交（API 层 shader 自带 projectionMatrix，此处仅为 cc 内部一致）
  if (cc.director!.setProjection && cc.Director.PROJECTION_2D !== undefined) {
    cc.director!.setProjection(cc.Director.PROJECTION_2D)
  }

  webglInited = true
}

/** 重置初始化状态（仅测试用） */
export function _resetInitState(): void {
  canvasInited = false
  webglInited = false
}

/**
 * 确保 cc 已初始化（CanvasRenderer 构造时调用）
 *
 * cc 尚未初始化 → 以 Canvas 模式初始化；
 * 已初始化为 WebGL（主渲染器）→ 跳过（drawSprite 强制 CanvasRenderCmd，两种模式均可用）。
 */
export function ensureCocos2dInitialized(view: HTMLCanvasElement): void {
  const cc = getCc()

  if (cc._renderType === undefined || cc._renderType === null) {
    initCocos2dCanvas(view)
  }
}