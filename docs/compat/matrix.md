# API 兼容矩阵

目标：**100% 仿写 PIXI v4 API**。本矩阵逐项跟踪覆盖度，随里程碑更新。

语义基准：RPG Maker MV **v1.6.3** 自带的 **PIXI v4.5.4**。

状态说明：✅ 已实现并通过契约测试 · 🚧 进行中 · ⬜ 未开始 · ➖ 不移植（注明原因）

## P0：MV + 保留库所需子集

| 模块 | 状态 | 里程碑 |
| --- | --- | --- |
| const/settings/utils（EventEmitter/pluginTarget/hex2rgb 等） | ✅ | M2 |
| math（Point/ObservablePoint/Matrix/Group/Transform 族） | ✅ | M2 |
| geometry（Rectangle/Circle/Ellipse/Polygon/RoundedRectangle）/Bounds | ✅ | M2 |
| display（DisplayObject/Container/Sprite/Graphics） | ✅ | M3 |
| textures（BaseTexture/Texture/RenderTexture/BaseRenderTexture/TextureTransform/TextureUvs） | ✅ | M3 |
| glCore（GLBuffer/GLTexture/GLFramebuffer/VertexArrayObject） | ✅ | M5 |
| Shader/Quad/ObjectRenderer/WebGLManager | ✅ | M5 |
| CanvasRenderer/CanvasSpriteRenderer/CanvasGraphicsRenderer/CanvasMaskManager | ✅ | M6 |
| extras.TilingSprite | ✅ | M6 |
| filters.VoidFilter/ColorMatrixFilter（矩阵 API） | ✅ | M6 |
| WebGLRenderer/RenderTarget/TextureManager/WebGLState/TextureGC | ✅ | M7 |
| SpriteRenderer/GraphicsRenderer/TilingSpriteRenderer/Extract | ✅ | M8 |
| FilterManager/MaskManager/StencilManager/SpriteMaskFilter/filterTransforms | ✅ | M9 |
| 保留库契约（pixi-tilemap/pixi-picture）+ 双模式 MV 端到端 | ✅ | M10 |
| 集成脚本（integrate/baseline/regression）+ 黄金回归（6 截图 0 像素差） | ✅ | M11 |

## P1：社区插件常用 API（P0 完成后推进）

| 模块 | 状态 |
| --- | --- |
| Text/TextStyle/TextMetrics/BitmapText | ✅ |
| AnimatedSprite/Ticker/Spritesheet | ✅ |
| 滤镜全集（Blur/BlurX/BlurY/FXAA/Noise/Displacement，filters 命名空间 8 成员对齐；AlphaFilter 不存在于 v4.5.4） | ✅ |
| interaction（InteractionData/InteractionManager/interactiveTarget/InteractionTrackingData/InteractionEvent，命名空间 5 成员对齐） | ✅ |
| accessibility（accessibleTarget/AccessibilityManager，命名空间 2 成员对齐） | ✅ |
| mesh（Mesh/Plane/Rope/NineSlicePlane）/particles（ParticleContainer） | ⬜ |
| prepare/loaders(resource-loader)/deprecation 别名 | ⬜ |

## 不移植

| 模块 | 原因 |
| --- | --- |
| （暂无） | interaction/accessibility 已于 P1-4 补齐（MV 自有 TouchInput，但原版 pixi.js 同样注册这两个插件，行为保持一致） |