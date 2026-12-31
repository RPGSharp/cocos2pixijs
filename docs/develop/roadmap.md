# 路线图

## 已完成（P0：MV + 保留库所需子集）

| 里程碑 | 内容 | 验证 |
| --- | --- | --- |
| M1 | 脚手架/许可/CI/vendor 快照 | GitHub Actions |
| M2 | 契约基础（const/settings/utils/math/geometry） | 单测 |
| M3 | 显示对象与纹理 | 单测 + 浏览器 |
| M4 | 后端接口与 cocos2d 适配 spike（风险闸门） | 浏览器逐像素 |
| M5 | glCore 与 Shader/Quad | 单测 + 浏览器 |
| M6 | Canvas 渲染器与插件（检查点 1） | MV canvas 契约 |
| M7 | WebGL 渲染器核心 | 浏览器 |
| M8 | WebGL 渲染插件与 Extract | 浏览器 |
| M9 | FilterManager/MaskManager/StencilManager | WindowLayer/ToneFilter 像素验证 |
| M10 | 保留库契约 + 双模式端到端（检查点 2） | 完整游戏流程零异常 |
| M11 | 集成脚本与黄金回归 | 6 截图 0 像素差 |
| M12 | 中文文档（VitePress） | docs:build |

当前状态：**RPG Maker MV（v1.6.3）项目双模式（WebGL/Canvas）完整游戏流程可玩**，
标题→地图→菜单→战斗→图片混合→色调→存读档全链路零 JS 异常，
与原版 PIXI 黄金基线像素级一致。

**验收底线：MV 项目正常启动。** `mv-startup.spec.ts` 以磁盘集成形态（不注入）
验证 auto/canvas/webgl 三模式「渲染器创建 → 自然 rAF 主循环 → 标题 → 地图 →
菜单 → 存读档」零异常；启动失败（如 `Graphics._renderer` 为 null）一律视为回归。

## 待推进（P1：社区插件常用 API，目标 100% 仿写）

按依赖顺序推进，每项完成后更新[兼容矩阵](/compat/matrix)：

1. ~~**Text/TextStyle/TextMetrics/BitmapText**~~ ✅（P1-1：单测 21 例 + 浏览器像素对比 0 差异）；
2. ~~**AnimatedSprite/Ticker/Spritesheet**~~ ✅（P1-2：单测 50 例 + 浏览器像素对比 0 差异 + 启动验收三模式全绿）；
3. ~~**滤镜全集**（Blur/BlurX/BlurY/FXAA/Noise/Displacement）~~ ✅（P1-3：单测 27 例 + 浏览器像素对比 0 差异 + 启动验收三模式全绿；filters 命名空间对齐原版 8 成员。**AlphaFilter 为 v5 新增，v4.5.4 不存在**，原条目有误已更正）；
4. ~~**interaction/accessibility**~~ ✅（P1-4：单测 65 例 + 浏览器事件序列与原版逐项一致 + 启动验收三模式全绿；interaction 命名空间 5 成员、accessibility 2 成员对齐原版，入口执行 performMixins。MV 自有 TouchInput，但原版 pixi.js 同样注册这两个插件，行为保持一致）；
5. **mesh（Mesh/Plane/Rope/NineSlicePlane）/particles（ParticleContainer）**——高级渲染插件；
6. **prepare/loaders(resource-loader)/deprecation 别名**——加载与旧 API 别名；
7. **100% 审计**：逐模块对照 v4.5.4 导出面，补齐遗漏，矩阵全绿。

## todos 机制

- 一个 todo 一个文件 `todos/NNN-名称.md`，固定四节：**目标 / 涉及文件 / 参考源码 / 验收标准**；
- 验收通过即删除该文件；编号只增不减；
- `todos/` 不纳入 git 管理（.gitignore）；
- 新里程碑开工前先写 todo，完成后删除并更新矩阵/文档。

## 上手步骤

1. 读[简介](/guide/introduction)与[双层架构总览](/architecture/overview)，理解「兼容层不变、后端可升级」；
2. 跑通[快速开始](/guide/quick-start)：build → test → test:browser → integrate；
3. 浏览器打开集成后的 MV 项目，体验双模式（`?canvas`），浏览器验收：
   F2 FPS、ModeBox、窗口开合、地图 looping、MadeWithMv Splash；
4. 读[代码地图](/develop/code-map)定位模块，读[调试指南](/develop/debugging)了解怪癖；
5. 改一处后端代码，跑 `bun run regression` 验证像素回归闭环；
6. 领取一个 P1 todo，按「todo → 实现 → 测试 → 矩阵 → 删 todo」循环推进。

## 关键纪律

1. **不改 MV 与保留库**：rpg_*.js / pixi-tilemap.js / pixi-picture.js 零改动；
2. **API 层禁止 import cc**：cc 变化全部吸收在 `src/backend/cocos2d/**`；
3. **怪癖保留**：v4 的疑似 bug 行为不"顺手修复"（见调试指南）；
4. **扩展不污染 PIXI**：新帮助函数进 `src/extensions/`；
5. **像素回归**：渲染相关改动必须过 regression（当前基线 0 像素差，超差即回归）。