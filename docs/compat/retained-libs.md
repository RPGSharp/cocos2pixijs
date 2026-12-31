# 保留库契约清单

RPG Maker MV 项目中的 `pixi-tilemap.js` 与 `pixi-picture.js` **原样保留、零改动**。
它们自带原生 WebGL 代码，直接在共享 `renderer.gl` 上运行，属于稳定契约面，
不经过后端抽象。兼容层必须满足下列全部契约（M10 已逐项像素级验证）。

## pixi-tilemap.js

### 命名空间与插件注册

| 契约 | 说明 |
| --- | --- |
| `PIXI.tilemap` | 命名空间对象，库自行挂载 `CompositeRectTileLayer`/`RectTileLayer`/`ZLayer`/`TileRenderer` 等 |
| `PIXI.WebGLRenderer.registerPlugin('tilemap', TileRenderer)` | 静态注册插件（`pluginTarget` 机制） |
| `PIXI.CanvasRenderer.registerPlugin('tilemap', CanvasTileRenderer)` | Canvas 模式同名插件 |
| `renderer.plugins.tilemap.tileAnim` | `[0, 0]` 动画偏移数组；MV `ShaderTilemap._hackRenderer` 每帧写入 |

### 渲染器契约面（TileRenderer / CompositeRectTileLayer）

| 契约 | 用途 |
| --- | --- |
| `PIXI.glCore.GLBuffer.createVertexBuffer / createIndexBuffer` | 顶点/索引缓冲（pixi-tilemap.js:742/786） |
| `PIXI.Shader`（ES5 `.call` 继承） | 自定义 tilemap 着色器（:503） |
| `PIXI.Matrix.IDENTITY` / `new PIXI.Matrix()` | 单位矩阵与全局矩阵（:148/206） |
| `PIXI.RenderTexture.create(2048, 2048)` | 离屏合成目标（:658） |
| `renderer.createVao()` / `renderer.bindVao(vao)` | VAO 工厂与绑定（:517/599/381） |
| `renderer.bindShader(shader)` / `renderer.bindTexture(tex, loc, forceLocation)` | 着色器/纹理绑定，**bindTexture 返回纹理单元号**（:696/707） |
| `renderer.setObjectRenderer(renderer.plugins.tilemap)` | 切换当前对象渲染器（:146） |
| `renderer._activeRenderTarget.projectionMatrix` | 投影矩阵读取（:149） |
| `renderer.textureManager.updateTexture(rt)` | RenderTexture 上传（:662） |
| `renderer.state.setBlendMode(PIXI.BLEND_MODES.NORMAL)` | GL 状态（:727） |
| `PIXI.settings` / `PIXI.SCALE_MODES` / `PIXI.WRAP_MODES` | 常量与设置 |

### MV 侧耦合

- `ShaderTilemap`（rpg_core.js）继承 `Tilemap`，`renderWebGL` 经 `_hackRenderer` 写入 `tileAnim`；
- `PIXI.glCore.VertexArrayObject.FORCE_NATIVE = true`、`PIXI.settings.GC_MODE`、
  `PIXI.tilemap.TileRenderer.SCALE_MODE/DO_CLEAR` 在 rpg_core.js 中直接赋值——
  这些对象必须可写（普通对象/函数静态属性）。

## pixi-picture.js

### 命名空间与插件注册

| 契约 | 说明 |
| --- | --- |
| `PIXI.extras` | 命名空间对象，库挂载 `PictureShader`/`OverlayShader`/`HardLightShader`/`PictureRenderer`/`PictureSprite` 等 |
| `PIXI.WebGLRenderer.registerPlugin('picture', PictureRenderer)` | pixi-picture.js:394 |
| `PIXI.CanvasRenderer.registerPlugin('picture', PIXI.CanvasSpriteRenderer)` | :395（Canvas 模式复用精灵渲染器） |

### 渲染器契约面（PictureRenderer / PictureShader）

| 契约 | 用途 |
| --- | --- |
| `PictureShader extends PIXI.Shader`（ES5 `.call` 继承） | :34–48；`uniforms.uSampler = [0, 1]`（sampler2D[2]） |
| `new PIXI.Quad(gl)` + `quad.initVao(shader)` | 全屏四边形（:41） |
| `new PIXI.Rectangle()` / `new PIXI.Matrix()` | 临时几何对象（:136–140） |
| `new PIXI.BaseRenderTexture(1024, 1024)` | 混合模式离屏目标（:142） |
| `mapFilterBlendModesToPixi(gl)` | 库内函数，为 OVERLAY/HARD_LIGHT 各建 3 个着色器（tilingMode 0/1/2，:71–76） |
| `renderer.bindShader` / `renderer.state.setBlendMode` | :184–185/235–236 |
| `renderer._activeRenderTarget` / `renderer.renderingToScreen` | 根目标判定（:191/227） |
| `renderer.bindTexture(rt, 1, true)` | **RT 纹理绑定到 1 号单元**：TextureManager.updateTexture 的 RT 分支必须先 `gl.activeTexture(TEXTURE0+location)` 再绑定（:225） |
| `renderer.bindVao(quad.vao)` + `quad.vao.draw(gl.TRIANGLES, 6, 0)` | :271/333 |
| `baseTex._glTextures[renderer.CONTEXT_UID]` / `baseTex.wrapMode` | 纹理状态内省（:380–386） |
| `PIXI.utils.hex2rgb` | 染色（:326/364） |
| `PIXI.ObjectRenderer`（ES5 继承） | PictureRenderer 基类（:392） |

### 混合分支语义（像素级验证）

- **根目标**（`renderingToScreen && renderTarget.root`）：`gl.readPixels` 读背景 → `texSubImage2D` 上传 → 着色器混合；
- **离屏目标**：`copyTexSubImage2D` 直接拷贝背景；
- 数学验证：红底 + 蓝源 OVERLAY → 红；HARD_LIGHT → 蓝（Cb=蓝时恒为蓝）。

### MV 侧耦合

- `Sprite._speedUpCustomBlendModes`（pixi-picture.js 对 PIXI.Sprite 的补丁）：
  自定义混合模式时 `setTimeout` 挂 `stage.filters = [Sprite.voidFilter]`——
  依赖 `PIXI.VoidFilter`、`Container.filters` setter 与 FilterManager 全链路；
- `Sprite_Picture.updateOther`（rpg_sprites.js）每帧从 `Game_Picture` 重置
  `opacity/blendMode/rotation`——测试混合模式必须改 `$gameScreen.picture(n)._blendMode`。

## 验证

| 测试 | 覆盖 |
| --- | --- |
| `tests/browser/mv-picture.spec.ts` | 插件注册、drawModes[OVERLAY/HARD_LIGHT] 各 3 着色器、根/离屏两分支逐像素 |
| `tests/browser/mv-full.spec.ts` | 双模式完整游戏流程（含图片混合、色调、存读档），零 JS 异常 |
| `bun run regression` | 与原版 PIXI 黄金基线 6 截图 0 像素差 |

## 规则

1. **不改保留库**：任何兼容性问题都在兼容层侧解决；
2. 契约面（上表）只增不减；新增 API 仿写不得破坏既有契约；
3. 保留库的原生 GL 调用与后端共享同一上下文，裸 GL 调用后必须同步 cc 状态缓存
   （见 [cc 集成陷阱](/architecture/cc-integration)）。