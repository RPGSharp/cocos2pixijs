# 双全局与扩展 API

兼容层产物 `cocos2pixi.js`（IIFE）挂载两个全局，职责严格分离：

| 全局 | 职责 | 约束 |
| --- | --- | --- |
| `window.PIXI` | 纯 PIXI v4 兼容命名空间 | 不混入任何扩展；社区插件依赖的稳定语义面 |
| `window.cocos2pixi` | 本项目扩展命名空间 | 帮助函数、版本/后端信息、诊断助手 |

## 为什么是两个全局

- 插件只认 `PIXI`。把扩展塞进 `PIXI` 会污染兼容面，未来升级/审计时难以区分「v4 语义」与「私货」；
- `PIXI` 由 tsdown IIFE `globalName='PIXI'` 直接挂载模块导出对象；
  `cocos2pixi` 由入口副作用显式赋值（`src/index.ts` 末尾，非浏览器环境守卫）。

## 导出约定（插件兼容关键）

1. **不导出会被外部写入的可变原始值成员**（如 `dontSayHello`）——
   让 MV/插件在命名空间对象上自行创建可写属性，避免打包器 live-binding/getter 问题；
2. **对象值导出的属性可变**：`settings/utils/glCore/extras/filters` 等以普通可变对象导出，
   插件可安全写入/追加成员（`utils` 以展开后的普通对象导出）；
3. **基类一律 ES5 构造函数风格**（function + prototype），支持 MV 的 `.call(this)` 继承、
   `Object.create(prototype)` 子类化与原型方法捕获；
4. `cocos2pixi` 同样是普通可变对象，使用方可按需挂载自己的扩展。

## window.cocos2pixi API

| 成员 | 类型 | 说明 |
| --- | --- | --- |
| `version` | `string` | 兼容层版本（当前 `0.1.0`） |
| `pixiVersion` | `string` | 目标 PIXI 版本（语义基准 `4.5.4`） |
| `mvVersion` | `string` | 目标 RPG Maker MV 版本（`1.6.3`） |
| `backend` | `{ name, version }` | 当前渲染后端信息（`cocos2d` / `3.14.0`） |
| `flipY(y, height)` | `number` | Y 坐标翻转：PIXI（y 向下）↔ cc（y 向上），`height - y` |
| `flipMatrixY(m, height)` | `MatrixLike` | 世界矩阵 y 翻转（无局部偏移的通用情形）：`{a, -b, -c, d, tx, H-ty}`，互逆 |
| `pixiToCcSpriteMatrix(wt, dx, dy, frameHeight, resolution, canvasHeight)` | `MatrixLike` | PIXI 精灵绘制状态 → cc `CanvasRenderCmd._worldTransform`（anchor/trim 折算 + resolution + y 翻转） |
| `getBackend()` | `RenderBackend` | 获取当前渲染后端实例（诊断/测试/高级集成用） |

### 示例

```js
// 坐标换算（PIXI 屏幕坐标 → cc 世界坐标）
const ccY = cocos2pixi.flipY(pixiY, renderer.height)

// 诊断当前后端
console.log(cocos2pixi.backend)        // { name: 'cocos2d', version: '3.14.0' }
console.log(cocos2pixi.getBackend().name)

// 挂载自己的扩展（普通可变对象）
cocos2pixi.myHelper = () => { /* ... */ }
```

## 规则

1. 扩展**不得污染 PIXI**：新增帮助函数一律进 `src/extensions/`；
2. 扩展可以依赖后端（如变换桥接），但 PIXI 命名空间内的 API 层代码禁止 import cc；
3. 扩展 API 不承诺 PIXI 语义兼容——它们是本项目私有能力，升级后端时可能调整。