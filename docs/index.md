---
layout: home
hero:
  name: cocos2pixijs
  text: PIXI v4 兼容层
  tagline: 保留 PIXI v4 语义，由可替换渲染后端（cocos2d.js）驱动，保障 RPG Maker MV 社区插件兼容
  actions:
    - theme: brand
      text: 快速开始
      link: /guide/quick-start
    - theme: alt
      text: 双层架构
      link: /architecture/overview
features:
  - title: 插件兼容
    details: 社区插件基于 PIXI v4 制作，兼容层保留 v4 语义（目标 100% API 仿写），插件无需修改。
  - title: 后端可替换
    details: 渲染由后端抽象承担，首个实现为 cocos2d.js；升级后端不动兼容层。
  - title: 双全局
    details: window.PIXI 用于兼容，window.cocos2pixi 用于扩展（坐标翻转等帮助函数）。
---