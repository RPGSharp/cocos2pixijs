import { defineConfig } from 'tsdown'

/**
 * tsdown 构建配置（双产物）
 *
 * 1. IIFE 产物 dist/cocos2pixi.js：供 RPG Maker MV 的 index.html 以 <script> 直接引入；
 *    globalName 为 PIXI，bundle 求值后 `var PIXI = …` 挂到全局（兼容命名空间）；
 *    扩展命名空间 window.cocos2pixi 由入口 src/index.ts 以副作用赋值。
 * 2. ESM 产物 dist/index.js + dist/index.d.ts：供现代打包器消费与类型提示。
 *    （tsdown 的 dts 仅支持 ESM/CJS 输出，IIFE 不产出声明文件，故单独一份 ESM 构建。）
 *
 * 默认不压缩，便于人工接手调试；发布时可按需开启 minify。
 */
export default defineConfig([
  {
    entry: ['src/index.ts'],
    format: ['iife'],
    globalName: 'PIXI',
    platform: 'browser',
    target: 'es2015',
    outDir: 'dist',
    dts: false,
    sourcemap: true,
    clean: true,
    minify: false,
    // earcut 需打入 bundle（IIFE 无模块环境）
    noExternal: ['earcut'],
    outputOptions: {
      entryFileNames: 'cocos2pixi.js',
    },
  },
  {
    entry: ['src/index.ts'],
    format: ['esm'],
    platform: 'browser',
    target: 'es2015',
    outDir: 'dist',
    dts: true,
    sourcemap: true,
    clean: false,
    minify: false,
    noExternal: ['earcut'],
  },
])