/**
 * mixins 工具（对照 pixi.js 27950-28027 行）
 *
 * deprecation 模块与部分插件使用 PIXI.utils.mixins。
 */

/** 将 source 的全部可枚举属性（含描述符）混入 target */
export function mixin(target: object, source: object): void {
  for (const k in source) {
    Object.defineProperty(target, k, Object.getOwnPropertyDescriptor(source, k)!)
  }
}

const mixins: object[] = []

/** 延迟混入（加入队列） */
export function delayMixin(target: object, source: object): void {
  mixins.push(target, source)
}

/** 执行全部延迟混入 */
export function performMixins(): void {
  for (let i = 0; i < mixins.length; i += 2) {
    mixin(mixins[i], mixins[i + 1])
  }

  mixins.length = 0
}