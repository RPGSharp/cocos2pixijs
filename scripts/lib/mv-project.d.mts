/**
 * mv-project.mjs 的类型声明（供 TS 浏览器测试导入）
 */

/** 解析 RPG Maker MV 项目根目录（MV_PROJECT 环境变量优先） */
export function resolveMvProject(fallback: string): string

/** 把夹具中的 MV 脚本引用改写为实际 MV 项目路径，生成同目录临时夹具 */
export function prepareMvFixture(fixturePath: string, mvRoot: string, name: string): string