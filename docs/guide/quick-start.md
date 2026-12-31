# 快速开始

## 环境

- [bun](https://bun.sh) 1.5.0+
- 兄弟仓库 `../cocos2djs`（后端源码，用于刷新 vendor 快照）
- MV 模板 `../Project1`（仅本地集成验收需要）

## 构建

```bash
bun install
bun run sync:backend   # 在 ../cocos2djs 构建并刷新 vendor/ 快照
bun run build          # 产出 dist/cocos2pixi.js（IIFE，window.PIXI）
bun run typecheck      # 类型检查
bun run test           # 单元测试（bun test）
```

## 集成到 MV 模板

```bash
bun run integrate      # 拷贝 vendor/cocos2d.js + dist/cocos2pixi.js 到 Project1/js/libs/，幂等改写 index.html
cd ../Project1 && python3 -m http.server 8080
```

浏览器打开 `http://localhost:8080/`。默认 auto（WebGL），`?canvas` 强制 Canvas 模式。

## 黄金回归（仅本地）

```bash
bun run baseline       # 原版 PIXI 渲染 MV 模板，采集 title/map/menu × webgl/canvas 共 6 张基线
bun run regression     # 兼容层截图与基线逐像素对比（pixelmatch），输出 diff 图与 report.json
```

- 基线/截图输出到 `tests/golden/`（git 忽略）；
- 确定性驱动：冻结 MV 主循环后固定步数推进，截图可复现；
- 当前基线与兼容层 **0 像素差**；渲染相关改动后必须重跑 regression。

## 手工验收

浏览器打开集成后的 Project1，检查：F2 FPS 显示、ModeBox、窗口开合、地图 looping、MadeWithMv Splash。

## 文档

```bash
bun run docs:dev       # 本地文档服务
bun run docs:build     # 静态站点
```

## CI

push/PR 触发 GitHub Actions（`.github/workflows/ci.yml`）：check（typecheck/单测/build/docs:build）+ browser（Playwright SwiftShader 夹具测试）。无需本地验证 CI 工作流本身。