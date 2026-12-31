# cocos2pixijs

[![CI](https://github.com/RPGSharp/cocos2pixijs/actions/workflows/ci.yml/badge.svg)](https://github.com/RPGSharp/cocos2pixijs/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)

为 RPG Maker MV 提供的 **PIXI v4 兼容层**（产物 `cocos2pixi.js`），由可替换渲染后端（首个实现 [cocos2d.js](https://github.com/RPGSharp/cocos2djs)）驱动。

## 为什么

MV 社区插件大多基于 PIXI v4，贸然升级 PIXI 会破坏插件。本项目：

- **兼容层不变**：保留 PIXI v4 语义（目标 100% API 仿写），社区插件（含 pixi-tilemap/pixi-picture）无需修改；
- **后端可升级**：渲染由后端抽象承担，后续直接升级 cocos2d.js 即可。

## 集成

MV 模板 `index.html` 仅注释 `js/libs/pixi.js` 一行：

```html
<script src="js/libs/cocos2d.js"></script>
<script src="js/libs/cocos2pixi.js"></script>
<script src="js/libs/pixi-tilemap.js"></script>   <!-- 原样保留 -->
<script src="js/libs/pixi-picture.js"></script>   <!-- 原样保留 -->
<!-- 其余脚本原样 -->
```

## 双全局

- `window.PIXI`：纯 PIXI v4 兼容命名空间；
- `window.cocos2pixi`：扩展命名空间（坐标翻转等帮助函数、版本/后端信息）。

## 快速开始

```bash
bun install
bun run sync:backend   # 刷新 vendor/ 后端快照（依赖 ../cocos2djs）
bun run build          # dist/cocos2pixi.js
bun run typecheck      # 类型检查
bun run test           # 单元测试
bun run test:browser   # 浏览器契约测试（Playwright + SwiftShader）
bun run integrate      # 注入 ../Project1（幂等，仅本地验收需要）
bun run baseline       # 原版 PIXI 黄金基线（6 截图，仅本地）
bun run regression     # 兼容层 vs 基线像素对比 + 差异报告（仅本地）
bun run docs:dev       # 中文文档
```

## 文档

中文文档基于 VitePress，位于 `docs/`：

- 指南：简介 / 快速开始 / 双全局与扩展 API / 许可
- 架构：双层架构总览 / 后端升级指南 / cc 集成陷阱
- 兼容性：API 兼容矩阵 / 保留库契约清单 / 仿写参考行号对照
- 交接：代码地图 / 调试指南与常见陷阱 / 路线图与交接清单

## 阶段任务

`todos/` 目录一个 todo 一个文件，完成即删；不纳入 git 管理。

## 许可

MIT，见 [LICENSE](./LICENSE)。第三方声明见 `docs/guide/licenses.md`。