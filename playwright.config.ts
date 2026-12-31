import { defineConfig } from '@playwright/test'

/**
 * Playwright 配置
 *
 * - CI（GitHub runner 无 GPU）使用 SwiftShader 软件 WebGL；
 * - 测试加载 tests/fixtures/ 下的自包含夹具（file:// 协议，经典 <script> 引入）；
 * - 完整 MV 流程验收依赖 RPG Maker MV 项目，仅本地执行（见 scripts/baseline|regression）。
 */
export default defineConfig({
  testDir: './tests/browser',
  fullyParallel: true,
  reporter: [['list']],
  use: {
    launchOptions: {
      args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'],
    },
  },
})