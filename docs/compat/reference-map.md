# 仿写参考行号对照

兼容层以 RPG Maker MV（v1.6.3）自带的 **PIXI v4.5.4** 为语义基准，参考文件为
MV 项目的 `js/libs/pixi.js`（UMD 打包产物，40318 行，未压缩，含完整 JSDoc）。

仿写原则：

1. **语义对照而非复制**：逐函数对照原版行为（含边界条件与怪癖），用 TypeScript ES5 构造函数风格重写；
2. **怪癖保留**：原版中看似 bug 的行为（如 FilterManager 的 `filterStack` 恒为 undefined、float uniform 的 `value !== uniformData[i]` 恒真比较）一律保留，插件可能依赖；
3. **行号会随版本漂移**：下表行号对应 v4.5.4 打包产物；更换参考版本后需重新定位（按符号名搜索）。

## 契约基础与工具

| 兼容层文件 | PIXI 符号 | 参考行号 |
| --- | --- | --- |
| `src/utils/EventEmitter.ts` | `EventEmitter()` | 2566 |
| `src/utils/pluginTarget.ts` | `pluginTarget()` | 28028 |
| `src/utils/mixins.ts` | `mixins()` | 28028 附近（utils 模块） |
| `src/utils/bit-twiddle.ts` | `nextPow2/isPow2` 等 | utils 模块（27335–28185 区间） |
| `src/utils/CanvasTinter.ts` | `CanvasTinter` | 21420 |
| `src/utils/canUseNewCanvasBlendModes.ts` | `canUseNewCanvasBlendModes()` | 16677 |
| `src/utils/mapCanvasBlendModesToPixi.ts` | `mapCanvasBlendModesToPixi()` | 16730 |
| `src/utils/mapPremultipliedBlendModes.ts` | `mapPremultipliedBlendModes()` | 27903 |
| `src/utils/mapWebGLDrawModesToPixi.ts` | `mapWebGLDrawModesToPixi()` | 20364 附近 |
| `src/const.ts` | `VERSION` / `BLEND_MODES` / `DRAW_MODES` / `SCALE_MODES` | 8261 / 8340 / 8380 / 8404 |
| `src/settings.ts` | `settings`（TARGET_FPMS/RESOLUTION/FILTER_RESOLUTION…） | 20420–20500 |
| `src/renderers/autoDetectRenderer.ts` | `autoDetectRenderer()` | 8233 |

## glCore / Shader / Quad

| 兼容层文件 | PIXI 符号 | 参考行号 |
| --- | --- | --- |
| `src/glCore/GLBuffer.ts` | `glCore.Buffer` | 21 |
| `src/glCore/GLFramebuffer.ts` | `glCore.Framebuffer` | 142 |
| `src/glCore/GLShader.ts` | `glCore.Shader` | 373 |
| `src/glCore/shader.ts` | `compileProgram` / `defaultValue` | 1169 / 1247 |
| `src/glCore/GLTexture.ts` | `glCore.Texture` | 460 |
| `src/glCore/VertexArrayObject.ts` | `VertexArrayObject()` | 795 |
| `src/shader/Shader.ts` | `PIXI.Shader`（`checkPrecision`） | 8159（8134） |
| `src/quad/Quad.ts` | `Quad()` | 19741 |

## 数学 / 几何

| 兼容层文件 | PIXI 符号 | 参考行号 |
| --- | --- | --- |
| `src/math/Point.ts` | `Point()` | 14705 |
| `src/math/ObservablePoint.ts` | `ObservablePoint()` | 14593 |
| `src/math/Matrix.ts` | `Matrix()` | 14072 |
| `src/math/GroupD8.ts` | `GroupD8` | 13922 |
| `src/geometry/Circle.ts` | `Circle()` | 14892 |
| `src/geometry/Ellipse.ts` | `Ellipse()` | 15007 |
| `src/geometry/Polygon.ts` | `Polygon()` | 15128 |
| `src/geometry/Rectangle.ts` | `Rectangle()` | 15257 |
| `src/geometry/RoundedRectangle.ts` | `RoundedRectangle()` | 15519 |

## 显示对象与纹理

| 兼容层文件 | PIXI 符号 | 参考行号 |
| --- | --- | --- |
| `src/display/Bounds.ts` | `Bounds()` | 8612 |
| `src/display/Container.ts` | `Container()` | 8974 |
| `src/display/DisplayObject.ts` | `DisplayObject()` | 9607 |
| `src/display/Transform.ts` | `Transform()` | 10279 |
| `src/display/TransformBase.ts` | `TransformBase()` | 10444 |
| `src/display/TransformStatic.ts` | `TransformStatic()` | 10546 |
| `src/display/Graphics.ts` | `Graphics()` | 10795 |
| `src/display/GraphicsData.ts` | `GraphicsData()` | 11919 |
| `src/display/Sprite.ts` | `Sprite()` | 20677 |
| `src/textures/BaseTexture.ts` | `BaseTexture()` | 24258 |
| `src/textures/BaseRenderTexture.ts` | `BaseRenderTexture()` | 24120 |
| `src/textures/Texture.ts` | `Texture()` | 25549 |
| `src/textures/RenderTexture.ts` | `RenderTexture()` | 25127 |
| `src/textures/TextureUvs.ts` | `TextureUvs()` | 26174 |
| `src/textures/TextureTransform.ts` | `TextureTransform()` | 30705 |
| `src/extras/TilingSprite.ts` | `TilingSprite()` | 30880 |

## 文本（P1）

| 兼容层文件 | PIXI 符号 | 参考行号 |
| --- | --- | --- |
| `src/text/TextStyle.ts` | `TextStyle()`（defaultStyle 23281 / 构造 23366 / getColor·areArraysEqual 23994–24049） | 23278–24049 |
| `src/text/TextMetrics.ts` | `TextMetrics()`（measureText 23015 / wordWrap 23064 / measureFont 23143） | 22978–23265 |
| `src/text/Text.ts` | `Text()`（updateText 22469 / _generateFillStyle 22750） | 22377–22961 |
| `src/text/BitmapText.ts` | `extras.BitmapText()`（registerFont 30439 / updateText 30254） | 30133–30672 |
| `src/utils/index.ts`（trimCanvas） | `trimCanvas()` | 28092 |

> v4.5.4 导出面：`Text/TextStyle/TextMetrics` 在 PIXI 顶层；`BitmapText` 仅在 `PIXI.extras`。
> 兼容层差异说明：`TextMetrics._canvas/_context` 由模块加载时创建改为首次访问懒创建（无 DOM 环境可安全导入）。

## 动画（P1）

| 兼容层文件 | PIXI 符号 | 参考行号 |
| --- | --- | --- |
| `src/ticker/Ticker.ts` | `ticker.Ticker()`（_tick 26722 / update 26952 / minFPS 27035） | 26611–27051 |
| `src/ticker/TickerListener.ts` | `TickerListener()`（内部类，不导出；emit 27149 / destroy 27196） | 27067–27225 |
| `src/ticker/index.ts` | `ticker.shared`（autoStart=true、destroy 空操作保护） | 27227–27305 |
| `src/textures/Spritesheet.ts` | `Spritesheet()`（BATCH_SIZE 25234 / _updateResolution 25326 / _processFrames 25376 / _nextBatch 25432） | 25233–25472 |
| `src/extras/AnimatedSprite.ts` | `extras.AnimatedSprite()`（update 29892 / textures setter 30043 / currentFrame 30070） | 29724–30084 |

> v4.5.4 导出面：`Spritesheet` 在 PIXI 顶层（core 13663）；`ticker` 为命名空间（`PIXI.ticker.Ticker/shared`）；
> `AnimatedSprite` 仅在 `PIXI.extras`（顶层无；`MovieClip` 别名属 deprecation，P1-6 实现）。
> 怪癖保留：`AnimatedSprite.updateTexture` 直写 `_texture` 不走 Sprite.texture setter（外部设置的宽高不保持）；
> `currentFrame` 对 -4%4 得 -0；`textures` setter 先 `gotoAndStop(0)`（按新数组回绕）再 `updateTexture()`。
> `Spritesheet._updateResolution` 非 1 分辨率会回写 baseTexture.resolution 并 update()（共享 baseTexture 时影响后续采样）。

## 渲染器与插件

| 兼容层文件 | PIXI 符号 | 参考行号 |
| --- | --- | --- |
| `src/renderers/SystemRenderer.ts` | `SystemRenderer()`（`generateTexture`） | 15701（15893） |
| `src/renderers/canvas/CanvasRenderer.ts` | `CanvasRenderer()`（`setBlendMode`） | 16060（16265） |
| `src/renderers/canvas/CanvasSpriteRenderer.ts` | `CanvasSpriteRenderer()` | 21295 |
| `src/renderers/canvas/CanvasGraphicsRenderer.ts` | `CanvasGraphicsRenderer()` | 12054 |
| `src/renderers/canvas/CanvasMaskManager.ts` | `CanvasMaskManager()` | 16372 |
| `src/renderers/canvas/CanvasRenderTarget.ts` | `CanvasRenderTarget()` | 16549 |
| `src/renderers/webgl/WebGLRenderer.ts` | `WebGLRenderer()`（`setBlendMode`） | 17269（17597） |
| `src/renderers/webgl/WebGLState.ts` | `WebGLState()`（含混合模式管理） | 17988 |
| `src/renderers/webgl/TextureManager.ts` | `TextureManager()` | 16928 |
| `src/renderers/webgl/TextureGC.ts` | `TextureGarbageCollector()` | 16805 |
| `src/renderers/webgl/RenderTarget.ts` | `RenderTarget()` | 19926 |
| `src/renderers/webgl/WebGLManager.ts` | `WebGLManager()` | 19595 |
| `src/renderers/webgl/ObjectRenderer.ts` | `ObjectRenderer()` | 19662 |
| `src/renderers/webgl/sprite/SpriteRenderer.ts` | `SpriteRenderer()` | 21774 |
| `src/renderers/webgl/graphics/GraphicsRenderer.ts` | `GraphicsRenderer()` | 12397 |
| `src/renderers/webgl/tiling/TilingSpriteRenderer.ts` | `TilingSpriteRenderer()` | 31856 |
| `src/renderers/webgl/extract/WebGLExtract.ts` | `WebGLExtract()` | 29484 |

## 滤镜与遮罩

| 兼容层文件 | PIXI 符号 | 参考行号 |
| --- | --- | --- |
| `src/filters/Filter.ts` | `Filter()` | 18276 |
| `src/filters/VoidFilter.ts` | `VoidFilter()` | 33514 |
| `src/filters/ColorMatrixFilter.ts` | `ColorMatrixFilter()` | 32633 |
| `src/filters/SpriteMaskFilter.ts` | `SpriteMaskFilter()` | 18609 |
| `src/filters/BlurFilter.ts` | `BlurFilter()` | 32016-32151 |
| `src/filters/BlurXFilter.ts` | `BlurXFilter()` | 32193-32317 |
| `src/filters/BlurYFilter.ts` | `BlurYFilter()` | 32359-32482 |
| `src/filters/generateBlurFragSource.ts` | `generateFragBlurSource()`（GAUSSIAN_VALUES） | 32484-32529 |
| `src/filters/generateBlurVertSource.ts` | `generateVertBlurSource()` | 32531-32573 |
| `src/filters/getMaxBlurKernelSize.ts` | `getMaxKernelSize()` | 32575-32589 |
| `src/filters/DisplacementFilter.ts` | `DisplacementFilter()` | 33174-33250 |
| `src/filters/FXAAFilter.ts` | `FXAAFilter()` | 33284-33302 |
| `src/filters/NoiseFilter.ts` | `NoiseFilter()` | 33418-33480 |
| `src/filters/filterTransforms.ts` | filterTransforms 模块 | 18696 之前（filters 目录） |
| `src/renderers/webgl/FilterManager.ts` | `FilterState()` / `FilterManager()` | 18696 / 18720 |
| `src/renderers/webgl/MaskManager.ts` | `MaskManager()` | 19249 |
| `src/renderers/webgl/StencilManager.ts` | `StencilManager()` | 19455 |

> `FilterManager/MaskManager/StencilManager` 在原版中是内部模块，**不在 PIXI 顶层导出**；
> 兼容层同样不导出（仅 `SpriteMaskFilter` 顶层导出），与原版一致。

### 滤镜全集（P1-3）导出面与怪癖

`PIXI.filters` 命名空间与原版模块 152（33306-33385 行）完全一致，恰好 8 个成员：
`FXAAFilter / NoiseFilter / DisplacementFilter / BlurFilter / BlurXFilter / BlurYFilter / ColorMatrixFilter / VoidFilter`。
`Filter` 与 `SpriteMaskFilter` 属 core 顶层导出，**不在 filters 命名空间**；
**AlphaFilter 为 v5 新增，v4.5.4 不存在**。三个模糊生成器为内部模块，不进导出面。

- **BlurX/Y firstRun**：首次 apply 按 `MAX_VARYING_VECTORS` 重新生成着色器，
  但 `glShaderKey` 保持构造时的键（原版语义，着色器缓存按旧键复用）；
- **BlurX/Y 构造 padding**：构造函数直接写 `strength`（不走 `blur` 访问器），
  padding 保持 Filter 缺省 4，直到 `blur` 被赋值才更新为 `|value|*2`；
- **BlurFilter.blendMode** 实际作用于 `blurYFilter._blendMode`（最后一遍）；
- **strength uniform**：`1/outSize * (outSize/inSize) * strength / passes`（X 按宽、Y 按高）；
- **DisplacementFilter**：构造即置 `maskSprite.renderable=false`；scale 参数
  null/undefined → 20；apply 的 ratio 按 `output.destinationFrame.width` 计算；
- **FXAAFilter 精度怪癖**：`filterArea` 在顶点（highp）/片元（mediump）间精度不一致，
  严格驱动（如 SwiftShader）拒绝链接——**原版 PIXI 同样失败**（已对照验证），
  宽容驱动下可正常工作；浏览器测试因此不对 FXAA 做渲染断言。

## 交互与无障碍

| 兼容层文件 | PIXI 符号 | 参考行号 |
| --- | --- | --- |
| `src/interaction/InteractionData.ts` | `InteractionData()` | 33532-33756 |
| `src/interaction/InteractionEvent.ts` | `InteractionEvent()` | 33756-33841 |
| `src/interaction/InteractionManager.ts` | `InteractionManager()` | 33841-35601 |
| `src/interaction/InteractionTrackingData.ts` | `InteractionTrackingData()` | 35601-35777 |
| `src/interaction/interactiveTarget.ts` | `interactiveTarget` 混入源 | 35829-35946 |
| `src/interaction/index.ts` | interaction 索引模块 159（5 成员） | 35777-35829 |
| `src/accessibility/accessibleTarget.ts` | `accessibleTarget` 混入源 | 7809-7867 |
| `src/accessibility/AccessibilityManager.ts` | `AccessibilityManager()` | 7315-7809 |
| `src/accessibility/index.ts` | accessibility 索引模块 42（2 成员） | 7867-7892 |

### 交互/无障碍（P1-4）导出面与怪癖

`PIXI.interaction` 命名空间与原版模块 159 完全一致，恰好 5 个成员（顺序一致）：
`InteractionData / InteractionManager / interactiveTarget / InteractionTrackingData / InteractionEvent`。
`PIXI.accessibility` 与模块 42 一致，恰好 2 个成员：`accessibleTarget / AccessibilityManager`。
两个管理器均在模块加载时 `delayMixin(DisplayObject.prototype, …)` 并
`registerPlugin`（渲染器构造即实例化）；入口在全部模块加载后调用
`utils.mixins.performMixins()`（原版主入口 40275 行语义）。

- **InteractionManager 构造**：`_deltaTime`/`didMove` 不初始化——首次 update
  的 `NaN < interactionFrequency` 恒假 → 必然执行（忠实保留）；
- **事件挂载**：pointer 优先（capture=true）、touch 始终直接监听提供原始数据；
  mouse 回退路径与原版一致；`mouse.global` 初始 (-999999, -999999)；
- **processInteractive**：子级逆序优先；`hitArea` 只关闭「父级 interactive 传递」
  （interactiveParent=false），自身 interactive 的子级仍独立命中；
  命中后停止后续 hitTest 但继续遍历派发；`interactiveChildren=false` 旁路子树；
- **click 语义**：仅当 trackedPointers 有 LEFT_DOWN/RIGHT_DOWN 标志才派发
  click/rightclick；目标≠画布 → *upoutside；touchend 后 over 复位；
- **数据池**：`releaseInteractionDataForPointerId` 形参个数为 1（原版以 2 参调用，
  多余实参被忽略）；`_reset` 仅重置 isPrimary；
- **CocoonJS 怪癖**：mapPositionToPoint 用 `resolution`（而非 1/resolution），
  configureInteractionEventForDOMEvent 对 touch 再除一次 resolution（双重除）；
  touch 全局坐标写回事件对象 globalX/globalY；
- **AccessibilityManager.activate/deactivate**：添加 mousemove 用 capture=true，
  移除时不带 capture（不对称，监听实际残留——原版怪癖）；
- **addChild 默认标题**：`'displayObject ' + this.tabIndex`——管理器自身无
  tabIndex 属性 → 'displayObject undefined'（原版怪癖）；
- **destroy 笔误**：置 `children[i].div = null`（而非 `_accessibleDiv`，忠实保留）；
- **updateAccessibleObjects 叶子怪癖**：对无 `children` 的叶子对象（Sprite/Graphics）
  不做守卫 → TAB 激活后遍历到叶子即抛错——**原版 PIXI 同样抛错**，
  浏览器对照因此只在纯 Container 场景验证 TAB 流程。

## 保留库参考

| 文件 | 关键符号 | 参考行号 |
| --- | --- | --- |
| `js/libs/pixi-tilemap.js`（MV 自带） | `TileRenderer` / `CompositeRectTileLayer` / `registerPlugin('tilemap')` | 617 起 / 32 / 806 |
| `js/libs/pixi-picture.js`（MV 自带） | `PictureShader` / `mapFilterBlendModesToPixi` / `PictureRenderer` / `registerPlugin('picture')` | 34 / 71 / 127 / 394–395 |

详见[保留库契约清单](/compat/retained-libs)。