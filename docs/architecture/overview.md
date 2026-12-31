# 双层架构总览

```
┌─ cocos2pixi.js（IIFE：window.PIXI 兼容 + window.cocos2pixi 扩展）─┐
│ API 层（稳定 PIXI v4 语义，后端无关，禁止 import cc）            │
│  契约基础/math/geometry/display/textures/glCore/Shader/Quad     │
│  renderers（Canvas/WebGL 契约、遍历、批处理、滤镜/遮罩编排）      │
│  filters/extras/utils —— 逐条对照 pixi.js 4.5.4 仿写            │
│ extensions（cocos2pixi 命名空间：坐标翻转/变换桥接帮助函数等）    │
│        │ 调用 RenderBackend 接口                                │
│ 后端抽象 src/backend/RenderBackend.ts                           │
│        │                                                        │
│ Cocos2dBackend src/backend/cocos2d/（唯一触碰 cc 的代码）        │
│  最小初始化/CanvasContextWrapper/渲染命令驱动/变换桥接           │
│  GPU 资源原语（cc.GLProgram/cc.Texture2D/cc.RenderTexture）      │
│  GL 状态缓存同步                                                │
└────────────────────────────────────────────────────────────────┘
        │ renderer.gl（共享上下文）
   pixi-tilemap.js / pixi-picture.js 的原生 GL 通道（稳定契约面，直跑）
```

## 职责划分

- **API 层**：场景图/变换/纹理数据模型、PIXI 渲染器契约与遍历、批处理与滤镜/遮罩编排、投影数学、glCore 缓冲/VAO、uniform setter、插件注册表、染色与混合映射。这些是插件依赖的稳定语义。
- **后端**：Canvas 实际绘制（驱动 cc 渲染命令）、WebGL GPU 资源工厂（着色器/纹理/离屏目标）、cc 最小初始化、GL 状态缓存同步。
- **保留库原生 GL 通道**：pixi-tilemap/pixi-picture 自带原生 WebGL 代码，直接在共享 `renderer.gl` 上运行，属于稳定契约面，不经过后端抽象。

## 架构规则

1. `src/backend/cocos2d/**` 是唯一引用 cc 的代码；API 层与 glCore 只依赖 `renderer.gl` 与后端接口。cc 升级带来的 API 变化全部吸收在后端适配器内。
2. 所有基类采用 ES5 构造函数风格（function + prototype），支持 MV 的 `.call(this)` 继承与原型方法捕获。
3. 不导出会被外部写入的可变原始值成员；对象值导出的属性可变。
4. 扩展（cocos2pixi）不得污染 PIXI 命名空间。

> 延伸阅读：[后端升级指南](/architecture/backend-upgrade)（RenderBackend 接口与升级流程）、
> [cc 集成陷阱](/architecture/cc-integration)（最小初始化/变换桥接/GL 状态缓存）、
> [保留库契约清单](/compat/retained-libs)（pixi-tilemap/pixi-picture 稳定契约面）。