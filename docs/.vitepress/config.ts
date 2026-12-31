import { defineConfig } from 'vitepress'

/**
 * VitePress 中文文档配置
 * 文档结构：guide（指南）/ architecture（架构）/ compat（兼容矩阵）/ develop（开发）
 */
export default defineConfig({
  lang: 'zh-CN',
  title: 'cocos2pixijs',
  description: 'PIXI v4 兼容层，由可替换渲染后端（cocos2d.js）驱动，保障 RPG Maker MV 社区插件兼容',
  themeConfig: {
    nav: [
      { text: '指南', link: '/guide/introduction' },
      { text: '架构', link: '/architecture/overview' },
      { text: '兼容矩阵', link: '/compat/matrix' },
      { text: '开发', link: '/develop/code-map' },
    ],
    sidebar: {
      '/guide/': [
        {
          text: '指南',
          items: [
            { text: '简介', link: '/guide/introduction' },
            { text: '快速开始', link: '/guide/quick-start' },
            { text: '双全局与扩展 API', link: '/guide/extensions' },
            { text: '许可与第三方声明', link: '/guide/licenses' },
          ],
        },
      ],
      '/architecture/': [
        {
          text: '架构',
          items: [
            { text: '双层架构总览', link: '/architecture/overview' },
            { text: '后端升级指南', link: '/architecture/backend-upgrade' },
            { text: 'cc 集成陷阱', link: '/architecture/cc-integration' },
          ],
        },
      ],
      '/compat/': [
        {
          text: '兼容性',
          items: [
            { text: 'API 兼容矩阵', link: '/compat/matrix' },
            { text: '保留库契约清单', link: '/compat/retained-libs' },
            { text: '仿写参考行号对照', link: '/compat/reference-map' },
          ],
        },
      ],
      '/develop/': [
        {
          text: '开发',
          items: [
            { text: '代码地图', link: '/develop/code-map' },
            { text: '调试指南与常见陷阱', link: '/develop/debugging' },
            { text: '路线图', link: '/develop/roadmap' },
          ],
        },
      ],
    },
    search: { provider: 'local' },
    outline: { label: '本页目录' },
    docFooter: { prev: '上一篇', next: '下一篇' },
  },
})