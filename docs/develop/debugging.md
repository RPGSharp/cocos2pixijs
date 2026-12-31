# 调试指南与常见陷阱

调试本项目时，绝大多数问题落在三类：MV 引擎怪癖、PIXI v4 语义怪癖、cc 集成陷阱。
本文汇总已踩过的坑与调试手段。cc 集成陷阱另见[专文](/architecture/cc-integration)。

## 测试与验证手段

```bash
bun run typecheck        # 类型检查
bun run test             # 单元测试（bun test，285 例）
bun run test:browser     # Playwright 浏览器测试（23 例，SwiftShader 软件 WebGL）
bun run integrate        # 注入 RPG Maker MV 项目（幂等）
bun run baseline         # 原版 PIXI 黄金基线（6 截图）
bun run regression       # 兼容层 vs 基线像素对比 + diff 图 + report.json
```

- 浏览器测试依赖 RPG Maker MV 项目的用例在 CI（无该项目）自动跳过；MV 项目路径可用 `MV_PROJECT` 环境变量指定；
- `tests/golden/diff/*.png` 是像素差异可视化，`tests/golden/report.json` 是数值报告；
- 单独调试某个浏览器用例：`bunx playwright test tests/browser/mv-full.spec.ts --headed`。

## MV 引擎怪癖（测试/调试必知）

### 1. Graphics.render 跳帧

`Graphics.render` 按耗时设置 `_skipCount = min(floor(elapsed/15), _maxSkip)`，
跳帧期间只递减计数、不渲染。**手动渲染前必须 `Graphics._skipCount = 0`**，
否则读到的是上一帧（甚至空帧）。

### 2. 新场景首次 WebGL 渲染为空

原版 PIXI 对新场景的首次 WebGL 渲染用于资源上传（pixi-tilemap 路径），
第二帧才是稳定画面。正常 MV 主循环每帧渲染故不可感知；
**手动截图/读像素要渲染两帧取第二帧**（`scripts/lib/capture.mjs` 已处理）。

### 3. Game_Screen.tone() 返回内部引用

`$gameScreen.tone()` 返回内部数组引用，`updateTone` 原地改写。
断言色调前必须 `.slice()` 快照，否则后续重置会污染已读值。
另注意 MV 1.x 的 API 是 `startTint(tone, duration)`（不是 startTone）。

### 4. Sprite_Picture 每帧重置混合模式

`Sprite_Picture.updateOther` 每帧从 `Game_Picture` 同步 `opacity/blendMode/rotation`。
直接改精灵的 `blendMode` 会被下一帧覆盖——**必须改 `$gameScreen.picture(n)._blendMode`**。

### 5. WebGL 读像素 y 翻转

`gl.readPixels` 原点在左下：屏幕坐标 `(x, y)` 对应 `readPixels(x, height - y, …)`。
且读回必须与渲染同任务（或 `preserveDrawingBuffer`）；`canvas.toDataURL` 同理。

### 6. 确定性驱动（黄金截图原理）

`SceneManager.stop()` 冻结 rAF 主循环后，手动执行固定次数的
`changeScene()/updateScene()` 并重置 `Graphics.frameCount`，可得到确定性画面：

- 淡入/窗口打开动画在固定步数后收敛（title 120 步、map 180 步、menu 120 步）；
- WebGL 水面动画由 `Graphics.frameCount` 驱动，Canvas 由 `Tilemap.animationCount` 驱动，固定步数下均确定；
- 等待场景就绪期间**不推进场景**（只 sleep），避免步数不确定；
- `SceneManager.resume()` 可恢复主循环。

### 7. _createRenderer 吞异常

`Graphics._createRenderer` 用 try/catch 包裹渲染器构造，失败时静默置
`_renderer = null`，随后主循环在 `Graphics.render` 抛
`Cannot read property 'render' of null`。**该报错是症状不是根因**：
真实异常被吞掉，需手动重放 `new PIXI.WebGLRenderer(...)` / `autoDetectRenderer(...)`
捕获原始错误（常见于 WebGL 上下文创建失败）。

### 8. NW.js 桌面启动要求非空应用名

MV 项目 `package.json` 的 `"name"` 为空字符串时，新版 NW.js（Chromium 159+ 内核，
如 0.122）会直接退出、页面脚本完全不执行（无报错弹窗）。
**桌面测试 play 前把 `"name"` 改为非空**（如项目名）。浏览器 HTTP 方式不受影响。

### 9. file:// 直接打开的限制

`file://` 打开 MV 项目时，渲染器可以创建，但 MV 的 XHR 数据加载被 CORS 拦截，
游戏卡在启动阶段。**验收与调试一律用 HTTP 服务**（`bun run integrate` 后
任意静态服务器，或浏览器测试内置服务）。

### 10. Splash→Title 重置 frameCount

MadeWithMv 插件的 `Scene_Splash.gotoTitleOrTest` 在进标题前调用
`DataManager.setupNewGame()`，其中 `Graphics.frameCount = 0`。
**场景刚切到 `Scene_Title` 的瞬间 frameCount 可能为 0**（首帧尚未渲染）；
断言渲染帧数前需等待 `frameCount > 0`（mv-startup.spec.ts 已处理）。

## PIXI v4 语义怪癖（仿写时刻意保留）

这些行为看似 bug，但插件可能依赖，**禁止"顺手修复"**：

| 怪癖 | 位置 | 说明 |
| --- | --- | --- |
| `filterStack` 恒 undefined | FilterManager.pushFilter | 4.5.4 中 `_activeRenderTarget.filterStack` 从未初始化，每次 push 都建新栈 |
| resolution 量化 | FilterManager | `(v * res | 0) / res` 截断 |
| float uniform 恒真比较 | FilterManager.syncUniforms | `value !== uniformData[i]` 对浮点恒真（原版如此） |
| destroy 置空引用 | StencilManager.destroy | `stencilMaskStack.stencilStack = null`（原版的对象引用写法） |
| 内部管理器不顶层导出 | PIXI 命名空间 | FilterManager/MaskManager/StencilManager 不在顶层导出，仅 SpriteMaskFilter 导出 |
| AnimatedSprite 直写 _texture | updateTexture | 不走 Sprite.texture setter，外部设置的宽高在换帧后不保持 |
| currentFrame 得 -0 | AnimatedSprite.currentFrame | `-4 % 4 + 4` 得 -0（`-0 < 0` 为 false）；Object.is 才区分 |
| textures setter 双回调 | AnimatedSprite.textures | 先 gotoAndStop(0)（按新数组长度回绕旧时间）再 updateTexture()，onFrameChange 可能触发两次 |
| 分辨率回写共享 baseTexture | Spritesheet._updateResolution | 非 1 分辨率改 baseTexture.resolution 并 update()，影响同 base 的其它纹理采样 |
| BlurX/Y firstRun 换着色器不换键 | BlurXFilter/BlurYFilter.apply | 首次 apply 按 GL 能力再生成着色器，但 glShaderKey 保持构造时的键（缓存按旧键复用） |
| BlurX/Y 构造 padding 缺省 4 | BlurXFilter/BlurYFilter 构造 | 直接写 strength（不走 blur 访问器），padding 保持 Filter 缺省 4，blur 赋值才更新为 \|value\|*2 |
| BlurFilter.blendMode 只作用 Y | BlurFilter.blendMode | get/set 转发 blurYFilter._blendMode（最后一遍） |
| DisplacementFilter 置 renderable=false | DisplacementFilter 构造 | 构造即把 maskSprite.renderable=false；scale null/undefined→20 |
| FXAA filterArea 精度不一致 | FXAAFilter 着色器 | 顶点 highp/片元 mediump，严格驱动（SwiftShader）拒绝链接——原版同样失败，非移植缺陷 |
| InteractionManager 首帧必执行 | InteractionManager 构造/update | `_deltaTime`/`didMove` 构造时不初始化，首次 update 的 NaN 比较恒假 → 必然执行 |
| release 形参个数为 1 | InteractionManager.releaseInteractionDataForPointerId | 原版以 2 参调用，多余实参被忽略；fn.length 保持 1 |
| CocoonJS touch 双重除 resolution | mapPositionToPoint + configureInteractionEventForDOMEvent | CocoonJS 分支用 resolution（而非 1/resolution），touch 再除一次；globalX/globalY 写回事件对象 |
| hitArea 不屏蔽 interactive 子级 | InteractionManager.processInteractive | hitArea 只关闭父级 interactive 传递；自身 interactive 的子级仍独立命中 |
| accessibility deactivate 移除不对称 | AccessibilityManager.deactivate | mousemove 添加 capture=true、移除不带 capture → 监听实际残留（原版怪癖） |
| addChild 默认标题 undefined | AccessibilityManager.addChild | `'displayObject ' + this.tabIndex`，管理器自身无 tabIndex → 'displayObject undefined' |
| accessibility destroy 笔误 | AccessibilityManager.destroy | 置 `children[i].div=null`（而非 _accessibleDiv），忠实保留 |
| updateAccessibleObjects 叶子抛错 | AccessibilityManager.updateAccessibleObjects | 对无 children 的叶子（Sprite/Graphics）不守卫 → TAB 激活后抛错；原版同样抛错，对照测试只用纯 Container 场景 |
| ES5 构造函数基类 | 全部基类 | `.call(this)` 继承 + `Object.create(prototype)` 子类化；ES6 class 会破坏 MV 继承 |
| 可变原始值不导出 | index.ts | `dontSayHello` 等让外部自行创建可写属性 |

## cc 集成陷阱（摘要）

详见[cc 集成陷阱](/architecture/cc-integration)，最致命的几条：

1. **`EVENT_RENDERER_INITED` 是一次性派发**——同一页面只能初始化一种渲染模式；
2. **严禁 `cc.glInvalidateStateCache()`**——内部 `kmGLFreeAll` 置空矩阵栈且无重建路径；
3. **不调用 `cc.game._initRenderer`**——会插入额外 DOM；手动置 renderer 字段；
4. `window.gl === cc._renderContext === renderer.gl` 必须恒等；
5. CanvasContextWrapper 使用前必须 `resetCache()/computeRealOffsetY()`，否则 NaN。

## 常见问题排查

| 症状 | 首查 |
| --- | --- |
| `Cannot read property 'render' of null` | `_createRenderer` 吞了构造异常（见怪癖 7）；手动重放构造捕获真因 |
| NW.js 双击即退、无画面 | `package.json` 的 `name` 为空（见怪癖 8） |
| file:// 打开卡在启动 | XHR 被 CORS 拦截，改用 HTTP（见怪癖 9） |
| 手动渲染全黑 | `_skipCount` 未重置 / 首帧资源上传（渲染两帧） |
| 混合模式不生效 | 改了精灵而非 `Game_Picture._blendMode`；stage 滤镜未挂（`_speedUpCustomBlendModes` 有 setTimeout） |
| 色调断言失败 | `tone()` 引用被原地改写，未快照 |
| 窗口背景异常 | `Bitmap.snap` → extract（webgl）/`_canvasRenderTarget.canvas`（canvas）路径 |
| 画面 y 翻转/偏移 | 变换桥接（transform.ts）与 CanvasContextWrapper 缓存 |
| 插件报 `X is not a constructor` | 基类被写成 ES6 class，或导出为 getter-only 命名空间对象 |
| FXAA 滤镜报 `getProgramParameter`/链接失败 | filterArea 顶点/片元精度不一致，严格驱动拒绝链接（原版同样失败，见怪癖表） |
| 交互坐标偏移 8px | cocos2d.js 给 body 加了 transform（绝对定位包含块变为 body）+ 默认 margin 8px；测试夹具以 `body.style.margin='0px'` 归一 |
| TAB 后 `children.length` 报错 | 场景含 Sprite/Graphics 叶子——原版 updateAccessibleObjects 同样抛错（见怪癖表），无障碍遍历只支持 Container 树 |
| 回归 diff 超差 | 看 `tests/golden/diff/*.png` 定位区域 → 对照渲染插件/滤镜数学 |

## 调试工作流

1. 复现：`bun run test:browser` 或集成后浏览器打开 MV 项目（`?canvas` 切换模式）；
   **项目正常启动是验收底线**：`mv-startup.spec.ts` 以磁盘集成形态验证
   auto/canvas/webgl 三模式「渲染器创建 → 标题 → 地图 → 菜单 → 存读档」零异常；
2. 定位：DevTools 断点 / `page.on('pageerror')` 收集异常；
3. 对照：以 MV 自带 PIXI v4.5.4 的原版行为为准（[行号对照](/compat/reference-map)）；
4. 修复：只改兼容层或后端适配器，不改 MV/保留库；
5. 验证：单测 → 浏览器测试 → regression 像素对比。