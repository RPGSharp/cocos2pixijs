/**
 * cc 全局访问与依赖面声明
 *
 * 本文件是后端适配器访问 cocos2d 的唯一入口。
 * 这里列出的就是「cc 依赖面」——升级 cocos2d.js 时只需核对本清单。
 * 类型以结构化最小声明描述，避免强依赖 vendor/cc-types 的完整性。
 */

/** cc 游戏对象最小依赖面 */
export interface CcGame {
  config: Record<string, unknown> | null
  canvas: HTMLCanvasElement | null
  _rendererInitialized: boolean
  RENDER_TYPE_CANVAS: number
  RENDER_TYPE_WEBGL: number
  EVENT_RENDERER_INITED: string
  CONFIG_KEY: Record<string, string>
  dispatchEvent(event: string, clearListeners?: boolean): void
}

/** cc 全局最小依赖面（详见 docs/architecture/cc-integration.md） */
export interface CcGlobal {
  game: CcGame
  _renderType: number
  _supportRender: boolean
  _canvas: HTMLCanvasElement | null
  _renderContext: unknown
  _drawingUtil: unknown
  _gameDiv: HTMLElement | null
  container: HTMLElement | null
  renderer: unknown
  rendererCanvas: unknown
  rendererWebGL: { init(): void }
  textureCache: { _initializingRenderer(): void }
  shaderCache: unknown
  view: unknown
  director: {
    getWinSize(): { width: number; height: number }
    setOpenGLView?(view: unknown): void
    setProjection?(projection: number): void
    PROJECTION_2D?: number
    _contentScaleFactor: number
  } | null
  winSize: { width: number; height: number } | null
  webglContext?: WebGLRenderingContext
  glExt?: Record<string, unknown>
  EGLView: { _getInstance(): unknown }
  Director: { _getInstance(): CcGlobal['director']; PROJECTION_2D: number }
  CanvasContextWrapper: new (ctx: CanvasRenderingContext2D) => CcCanvasContextWrapper
  DrawingPrimitiveCanvas?: new (wrapper: unknown) => unknown
  DrawingPrimitiveWebGL?: new (gl: WebGLRenderingContext) => unknown
  Sprite: (new (texture?: unknown) => CcSprite) & {
    CanvasRenderCmd: new (node: unknown) => CcSpriteCanvasRenderCmd
  }
  Texture2D: new () => CcTexture2D
  GLProgram: new () => CcGLProgram
  RenderTexture: new (w: number, h: number, format?: number, depthStencil?: number) => CcRenderTexture
  ENABLE_GL_STATE_CACHE: number
  _currentShaderProgram: number
  _currentBoundTexture: number[]
  _blendingSource: number
  _blendingDest: number
  setProjectionMatrixDirty?(): void
  g_NumberOfDraws: number
}

/** CanvasContextWrapper 依赖面 */
export interface CcCanvasContextWrapper {
  getContext(): CanvasRenderingContext2D
  setTransform(t: { a: number; b: number; c: number; d: number; tx: number; ty: number }, sx: number, sy: number): void
  setGlobalAlpha(alpha: number): void
  setCompositeOperation(op: string): void
  setFillStyle(style: string | CanvasPattern): void
  computeRealOffsetY(): void
  setOffset(x: number, y: number): void
  resetCache(): void
  save(): void
  restore(): void
}

/** cc.Sprite 依赖面（仅用其节点字段，绘制走 CanvasRenderCmd 直驱） */
export interface CcSprite {
  _texture: unknown
  _rect: { width: number; height: number }
  _offsetPosition: { x: number; y: number }
  _contentSize: { width: number; height: number }
  _flippedX: boolean
  _flippedY: boolean
  _renderCmd: unknown
  _opacity: number
  _color: { r: number; g: number; b: number }
}

/** cc.Texture2D 依赖面 */
export interface CcTexture2D {
  _htmlElementObj: CanvasImageSource | null
  _textureLoaded: boolean
  _webTextureObj: WebGLTexture | null
  _hasPremultipliedAlpha: boolean
  _pattern?: string
  initWithElement(element: CanvasImageSource): void
  handleLoadedTexture(premultiplied?: boolean): void
  getName(): WebGLTexture | null
}

/** cc.GLProgram 依赖面 */
export interface CcGLProgram {
  initWithString(vert: string, frag: string): boolean
  link(): boolean
  getProgram(): WebGLProgram
}

/** cc.RenderTexture 依赖面（仅作 FBO 工厂，不用 begin/end） */
export interface CcRenderTexture {
  _texture: CcTexture2D
  _renderCmd: {
    _fBO: WebGLFramebuffer
    _depthRenderBuffer?: WebGLRenderbuffer
  }
  cleanup?(): void
}

/** cc.Sprite.CanvasRenderCmd 依赖面（直驱 rendering） */
export interface CcSpriteCanvasRenderCmd {
  _node: unknown
  _worldTransform: { a: number; b: number; c: number; d: number; tx: number; ty: number }
  _displayedOpacity: number
  _displayedColor: { r: number; g: number; b: number }
  _blendFuncStr: string
  _textureToRender: CcTexture2D | null
  _colorized: boolean
  _textureCoord: {
    renderX: number
    renderY: number
    x: number
    y: number
    width: number
    height: number
    validRect: boolean
  }
  rendering(wrapper: CcCanvasContextWrapper, scaleX: number, scaleY: number): void
}

/** 获取 cc 全局（未加载时抛错） */
export function getCc(): CcGlobal {
  const cc = (globalThis as unknown as { cc?: CcGlobal }).cc

  if (!cc) {
    throw new Error('cocos2d.js 未加载：请先引入 js/libs/cocos2d.js')
  }

  return cc
}

/** cc 是否已加载（不抛错） */
export function hasCc(): boolean {
  return typeof (globalThis as unknown as { cc?: unknown }).cc !== 'undefined'
}