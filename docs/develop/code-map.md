# 代码地图

## 目录

| 路径 | 职责 |
| --- | --- |
| `src/index.ts` | 入口：组装 PIXI 命名空间 + 副作用赋值 window.cocos2pixi |
| `src/extensions/` | 扩展命名空间（坐标翻转等帮助函数、版本/后端信息） |
| `src/const.ts` / `src/settings.ts` | 常量与全局设置 |
| `src/math/` `src/geometry/` `src/utils/` | 数学/几何/工具 |
| `src/display/` `src/textures/` | 显示对象与纹理 |
| `src/glCore/` `src/shader/` `src/quad/` | GL 核心对象 |
| `src/renderers/` | Canvas/WebGL 渲染器与插件 |
| `src/filters/` `src/extras/` | 滤镜与扩展显示对象 |
| `src/backend/` | 后端接口与 cocos2d 适配器（唯一触碰 cc 的代码） |
| `cocos2djs/` | 后端引擎源码（git submodule，github.com/RPGSharp/cocos2djs） |
| `vendor/` | 后端快照（cocos2d.js + cc-types + 许可 + VERSION），由 submodule 构建产出 |
| `tests/unit/` `tests/browser/` `tests/fixtures/` | 单测/浏览器测试/自包含夹具 |
| `scripts/` | sync-backend/integrate/baseline/regression（`scripts/lib/` 为共用助手） |
| `todos/` | 阶段任务（git 忽略，完成即删） |

## todos 机制

- 一个 todo 一个文件 `todos/NNN-名称.md`，固定四节：目标 / 涉及文件 / 参考源码 / 验收标准；
- 验收通过即删除该文件；编号只增不减；
- `todos/` 不纳入 git 管理。

## 关键约定

1. 基类一律 ES5 构造函数风格（`.call` 继承兼容）；
2. API 层禁止 import cc；
3. 仿写以 RPG Maker MV（v1.6.3）自带的 PIXI v4.5.4 为语义参考，关键行号见[仿写参考行号对照](/compat/reference-map)。

> 延伸阅读：[调试指南与常见陷阱](/develop/debugging)、[路线图](/develop/roadmap)。