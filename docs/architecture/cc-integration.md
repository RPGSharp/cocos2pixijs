# cocos2d 集成细节（M4 spike 结论）

本文档记录兼容层后端适配器（`src/backend/cocos2d/`）与 cocos2d.js（Web-only v3.14）集成的关键事实与约束，供升级后端时核对。

## 最小初始化（不启动主循环）

复刻 `cc.game.prepare` 前半段，跳过 `_initEvents/_setAnimFrame/_runMainLoop`：

1. `cc.game.config = { id, renderMode, debugMode: 0, width, height, frameRate, showFPS }`（`cc.GLProgram.link` 等读取 `config.debugMode`，config 不可为 null）；
2. 手动置 `cc._renderType/_supportRender/_canvas/cc.container/cc._renderContext/cc.renderer/cc.textureCache._initializingRenderer()/cc._drawingUtil`；
   - **不调用 `cc.game._initRenderer`**：它会插入 `#Cocos2dGameContainer` div 并改 canvas 属性；`cc.container` 复用 canvas 父节点避免新增 DOM；
3. `cc.game._rendererInitialized = true`；
4. **派发 `cc.game.dispatchEvent(cc.game.EVENT_RENDERER_INITED, true)`**——分水岭：`cc.Texture2D`、Director/DrawNode 方法集、textureCache 方法在此事件回调中安装；监听为一次性（派发后清空），**同一页面只能初始化一种渲染模式**；
5. `cc.view = cc.EGLView._getInstance()` → `cc.director = cc.Director._getInstance()` → `setOpenGLView(cc.view)` → `cc.winSize = director.getWinSize()`（顺序不可反；`cc.contentScaleFactor()` 依赖 director 存在）。

WebGL 模式额外：`cc._renderContext = gl`、`window.gl = gl`、`cc.webglContext = gl`（CCGLStateCache/RendererWebGL/CCEGLView 多处直接用全局 `gl`）、`cc.rendererWebGL.init()`、`cc.glExt`；随后 `director.setProjection(PROJECTION_2D)`。

**禁止**：`cc.game.run/prepare/resume/setFrameRate/_runMainLoop`。

## Canvas 绘制（直驱渲染命令）

`cc.Sprite.CanvasRenderCmd.rendering(wrapper, scaleX, scaleY)` 自包含，只读：
- `cmd._worldTransform`（y 向上世界矩阵）、`cmd._displayedOpacity/_blendFuncStr/_textureToRender/_colorized/_textureCoord`；
- `node._offsetPosition/_rect/_flippedX/_flippedY/_texture`。

后端直接配置这些字段后调用 `rendering(wrapper, 1, 1)`，**不走节点 setter/visit**（避免 `cc.renderer` 脏标记依赖）。代理精灵强制替换为 `CanvasRenderCmd`（WebGL 模式下 `cc.Sprite` 默认 `WebGLRenderCmd` 无 `rendering()`）。

### CanvasContextWrapper

- 可包装任意 2d context（含 MV 运行时替换的临时 canvas）；`_realOffsetY = ctx.canvas.height + _offsetY`；
- 使用前必须 `resetCache()`/`computeRealOffsetY()`（否则 `setTransform` 产生 NaN）；`scaleX/scaleY` 必须传数值；
- 外部直接改写 2D 状态后需 `resetCache()`（缓存 `_currentAlpha/_currentFillStyle/_currentCompositeOperation/_currentStrokeStyle`）；
- `setTransform` 映射：`ctx.setTransform(a*sx, -b*sy, -c*sx, d*sy, offsetX + tx*sx, realOffsetY - ty*sy)`。

### 变换桥接（transform.ts）

PIXI（y 向下）→ cc（y 向上）。精灵桥接（cc 在局部 `(0,-h)` 画 `w×h`）：

```
a' = res*a, b' = -res*b, c' = -res*c, d' = res*d
tx' = res*(tx + a*dx + c*(h+dy))
ty' = H - res*(ty + b*dx + d*(h+dy))
```

`dx/dy` 为 PIXI 局部目标偏移（anchor/trim 已折算），`H` 为被绘制 context 的 canvas 高度。浏览器 spike 已验证与 PIXI `setTransform + drawImage` 逐像素一致（含缩放/斜切/alpha/临时 canvas）。

### 混合模式

cc 自带 `_blendFuncStr` 映射仅 4 种（source-over/lighter/destination-in/destination-out）；后端**直接注入 PIXI 映射串**（multiply/screen/overlay 等）。

## WebGL GPU 资源原语

- **着色器**：`cc.GLProgram.initWithString + link`；`_compileShader` 自动前置 `precision` 与内置 uniform（`CC_PMatrix` 等）——**PIXI.Shader 不重复注入 precision**；`link()` 默认不校验 LINK_STATUS（debugMode=0），后端自行 `gl.getProgramParameter` 校验；原生句柄 `getProgram()`，可自行 `getActiveAttrib/getActiveUniform` 内省。
- **纹理**：`cc.Texture2D.initWithElement + handleLoadedTexture(true)`（预乘 alpha，与 PIXI 普通纹理一致）；原生句柄 `getName()`（即 `_webTextureObj`，**无 getNativeTexture**）；重上传 = 再调 `handleLoadedTexture`（无 `update()`）；`handleLoadedTexture` 依赖 `cc.game._rendererInitialized` 且会经 `cc.shaderCache` 编译默认纹理着色器。
- **离屏目标**：`cc.RenderTexture` 仅作 FBO 工厂（`_renderCmd._fBO` + `_texture._webTextureObj`）；**不用 begin/end**（强耦合 director/矩阵栈/缓存模式）；cc 默认 NPOT→POT 填充，PIXI 要求精确尺寸 → 后端重建精确尺寸颜色附件；**无 resize**，重建会泄漏旧资源 → 后端 dispose 管理生命周期。

## GL 状态缓存共存（关键）

本版本**无 `cc.gl` 门面**；状态缓存为扁平字段（CCGLStateCache.js）：
`cc._currentShaderProgram / cc._currentBoundTexture[16] / cc._blendingSource / cc._blendingDest`。

- 兼容层/保留库裸 GL 调用（useProgram/bindTexture/blendFunc）后调用 `syncCcStateCache()` 失效对应字段；
- **严禁 `cc.glInvalidateStateCache()`**：内部 `cc.kmGLFreeAll()` 置空矩阵栈且无重建路径；
- `cc.glBindTexture2D` 只接受 `cc.Texture2D`（非原生句柄）；
- `window.gl === cc._renderContext === renderer.gl` 必须恒等；
- 可选：加载前设 `cc.ENABLE_GL_STATE_CACHE = 0` 关闭缓存（单文件产物需改 CCConfig 重打包，运行时改无效）。

## cc 依赖面清单

见 `src/backend/cocos2d/cc-access.ts` 的结构化声明——升级 cocos2d.js 时逐项核对。