# 后端升级指南

双层架构的核心承诺：**兼容层（PIXI v4 语义）不变，渲染后端可独立升级**。
本文说明后端接口、升级流程与核对清单。

## 后端接口（RenderBackend）

`src/backend/RenderBackend.ts` 是 API 层与后端之间的唯一契约：

| 方法 | 职责 |
| --- | --- |
| `initCanvas(view)` | Canvas 模式初始化（**不启动宿主引擎主循环**） |
| `attachWebGL(gl, view)` | WebGL 模式挂载（gl 由 API 层渲染器创建，后端共享） |
| `drawSprite(ctx, state)` | Canvas 精灵绘制（ctx 可能被 MV 运行时替换到临时 canvas） |
| `compileProgram(gl, vert, frag)` | 编译链接着色器，返回原生 program |
| `uploadTexture(gl, source)` | 上传纹理（默认预乘 alpha，与 PIXI 一致） |
| `refreshTexture(gl, source)` | 重上传纹理（源内容/尺寸变化后） |
| `createRenderTarget(gl, w, h)` | 创建离屏目标（**精确尺寸，非 POT 填充**），返回带 `dispose()` 的句柄 |
| `syncStateCache()` | 裸 GL 调用后同步宿主引擎状态缓存 |

`SpriteDrawState` 由 API 层按 PIXI `CanvasSpriteRenderer` 语义计算完毕
（世界矩阵、anchor/trim 折算、resolution、alpha、混合串），后端只负责绘制。

**注意**：保留库（pixi-tilemap/pixi-picture）的原生 GL 通道直接在 `renderer.gl`
上运行，不经过本接口；后端必须与其共享同一 GL 上下文并协调状态缓存。

## 当前实现：cocos2d 适配器

`src/backend/cocos2d/` 是**唯一触碰 cc 的代码**：

| 文件 | 职责 |
| --- | --- |
| `init.ts` | cc 最小初始化（复刻 `cc.game.prepare` 前半段，跳过主循环） |
| `draw-canvas.ts` | 直驱 `cc.Sprite.CanvasRenderCmd.rendering` + CanvasContextWrapper |
| `transform.ts` | PIXI（y 向下）↔ cc（y 向上）变换桥接 |
| `gpu-resources.ts` | cc.GLProgram/cc.Texture2D/cc.RenderTexture GPU 原语 |
| `state-sync.ts` | CCGLStateCache 扁平字段同步 |
| `cc-access.ts` | **cc 依赖面结构化清单**（升级时逐项核对） |

集成细节与陷阱见 [cc 集成陷阱](/architecture/cc-integration)。

## 升级流程

### 1. 更新 submodule 并刷新后端快照

后端引擎源码以 git submodule 引入（`cocos2djs/` → github.com/RPGSharp/cocos2djs）：

```bash
git submodule update --init            # 首次拉取
cd cocos2djs && git fetch && git checkout <目标提交> && cd ..
bun run sync:backend                   # 在 submodule 构建并刷新 vendor/（cocos2d.js + cc-types + VERSION + 许可）
```

`vendor/VERSION` 记录 submodule 提交号，保证快照可溯源、可复现。

### 2. 核对 cc 依赖面

打开 `src/backend/cocos2d/cc-access.ts`，逐项确认新版本中：

- 初始化序列（`cc.game.config` → 手动 renderer 字段 → `EVENT_RENDERER_INITED` 派发 → view/director）是否仍然成立；
- `EVENT_RENDERER_INITED` 回调安装的方法集（Texture2D/Director/DrawNode/textureCache）是否有增删；
- `CanvasRenderCmd.rendering` 读取的字段（`_worldTransform/_displayedOpacity/_blendFuncStr/_textureToRender/_colorized/_textureCoord`）是否变化；
- GPU 原语 API（`GLProgram.initWithString/link/getProgram`、`Texture2D.initWithElement/handleLoadedTexture/getName`、`RenderTexture._renderCmd._fBO`）是否变化；
- 状态缓存字段（`cc._currentShaderProgram/_currentBoundTexture/_blendingSource/_blendingDest`）是否变化。

任何变化**只修改 `src/backend/cocos2d/**`**，API 层零改动。

### 3. 回归验证（由窄到宽）

```bash
bun run typecheck        # 类型（cc-types 快照同步更新）
bun run test             # 单元测试
bun run test:browser     # 浏览器契约测试（含双模式 MV 端到端）
bun run build            # 重新打包
bun run integrate        # 注入 RPG Maker MV 项目（幂等）
bun run regression       # 与原版 PIXI 黄金基线像素对比
```

若基线缺失或 MV 项目有变，先 `bun run baseline` 重新采集。

### 4. 浏览器验收

浏览器打开集成后的 MV 项目：F2 FPS 显示、ModeBox、窗口开合、地图 looping、MadeWithMv Splash。

## 替换为其他后端

实现 `RenderBackend` 接口的新适配器（如 `src/backend/other/`），在入口切换注入即可。
约束不变：

1. 不启动宿主主循环（MV 自有 `SceneManager` 循环）；
2. WebGL 共享 API 层创建的 gl 上下文（`window.gl === renderer.gl` 恒等，若宿主有全局 gl 依赖）；
3. 离屏目标精确尺寸 + 显式 dispose（防泄漏）；
4. 裸 GL 调用后同步宿主状态缓存；
5. Canvas 绘制支持临时 canvas（MV `Bitmap.snap`/`WindowLayer` 会运行时替换 context）。

## 升级检查清单

- [ ] submodule 提交、`vendor/VERSION` 与 cc-types 已更新
- [ ] cc-access 清单逐项核对通过
- [ ] typecheck / 单测 / 浏览器测试全绿
- [ ] regression 6 截图在容差内（当前基线为 0 像素差）
- [ ] 浏览器验收五项通过
- [ ] 兼容矩阵与本文档同步更新