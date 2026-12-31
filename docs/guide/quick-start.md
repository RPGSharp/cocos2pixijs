# 快速开始

## 环境

- [bun](https://bun.sh) 1.5.0+
- git submodule `cocos2djs/`（后端引擎源码，仅刷新 vendor 快照时需要）
- RPG Maker MV **v1.6.3** 项目（仅本地集成验收需要，路径用 `MV_PROJECT` 环境变量指定）

## 获取源码

```bash
git clone --recursive https://github.com/RPGSharp/cocos2pixijs.git
# 或已克隆后补拉 submodule：
git submodule update --init
```

## 构建

```bash
bun install
bun run sync:backend   # 在 cocos2djs submodule 构建并刷新 vendor/ 快照
bun run build          # 产出 dist/cocos2pixi.js（IIFE，window.PIXI）
bun run typecheck      # 类型检查
bun run test           # 单元测试（bun test）
```

> vendor/ 快照已随仓库提交，日常构建/测试**无需**初始化 submodule；
> 仅升级后端时执行 `sync:backend`（见[后端升级指南](/architecture/backend-upgrade)）。

## 集成到 RPG Maker MV 项目

```bash
bun run integrate                          # 默认读取兄弟目录下的 MV 项目
MV_PROJECT=/path/to/mv-project bun run integrate   # 指定 MV 项目路径
```

脚本把 `vendor/cocos2d.js` + `dist/cocos2pixi.js` 拷贝到 MV 项目的 `js/libs/`，
幂等改写 `index.html`（仅注释 `pixi.js`，其余脚本零改动）。

在 MV 项目目录启动静态服务（如 `python3 -m http.server 8080`），
浏览器打开 `http://localhost:8080/`。默认 auto（WebGL），`?canvas` 强制 Canvas 模式。

## 黄金回归（仅本地）

```bash
bun run baseline       # 原版 PIXI 渲染 MV 项目，采集 title/map/menu × webgl/canvas 共 6 张基线
bun run regression     # 兼容层截图与基线逐像素对比（pixelmatch），输出 diff 图与 report.json
```

- 基线/截图输出到 `tests/golden/`（git 忽略）；
- 确定性驱动：冻结 MV 主循环后固定步数推进，截图可复现；
- 当前基线与兼容层 **0 像素差**；渲染相关改动后必须重跑 regression。

## 浏览器验收

浏览器打开集成后的 MV 项目，检查：F2 FPS 显示、ModeBox、窗口开合、地图 looping、MadeWithMv Splash。

## 文档

```bash
bun run docs:dev       # 本地文档服务
bun run docs:build     # 静态站点
```

## CI

push/PR 触发 GitHub Actions（`.github/workflows/ci.yml`）：check（typecheck/单测/build/docs:build）+ browser（Playwright SwiftShader 夹具测试）。无需本地验证 CI 工作流本身。