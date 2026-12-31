# 简介

cocos2pixijs 为 RPG Maker MV（**v1.6.3**，自带 PIXI v4.5.4）提供 **PIXI v4 兼容层**（产物 `cocos2pixi.js`）。

## 为什么需要它

MV 社区插件大多基于 PIXI v4 制作，贸然升级 PIXI 会导致插件不可用。本项目采用双层架构：

- **兼容层（cocos2pixi.js）**：保留 PIXI v4 语义，目标是完全仿写 PIXI v4 API（100% 兼容，分阶段推进，见[兼容矩阵](/compat/matrix)）。语义稳定，不随后端变化。
- **渲染后端（cocos2d.js）**：兼容层的底层实现由可替换后端承担，首个实现是 [cocos2djs](https://github.com/RPGSharp/cocos2djs)（Web-only cocos2d-html5 v3.14，以 git submodule 引入）。**后续只需升级后端，兼容层不变**。

## 集成效果

MV 项目 `index.html` 仅注释 `js/libs/pixi.js` 一行，其余脚本零改动：

```html
<script src="js/libs/cocos2d.js"></script>
<script src="js/libs/cocos2pixi.js"></script>
<script src="js/libs/pixi-tilemap.js"></script>   <!-- 原样保留 -->
<script src="js/libs/pixi-picture.js"></script>   <!-- 原样保留 -->
<!-- 其余脚本原样 -->
```

## 双全局

- `window.PIXI`：纯 PIXI v4 兼容命名空间（不混入扩展）；
- `window.cocos2pixi`：扩展命名空间（坐标翻转等帮助函数、版本/后端信息）。

## 许可

MIT，详见[许可与第三方声明](/guide/licenses)。