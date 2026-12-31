/**
 * pluginTarget —— 渲染器插件混入（对照 pixi.js 28028-28065 行）
 *
 * 保留库在加载时调用 PIXI.CanvasRenderer.registerPlugin / PIXI.WebGLRenderer.registerPlugin，
 * 渲染器构造时 initPlugins() 实例化全部已注册插件。
 */

/** 插件构造器 */
export type PluginConstructor = new (renderer: unknown) => { destroy(): void }

/** 可混入插件能力的构造器形状 */
export interface PluginTargetShape {
  __plugins: Record<string, PluginConstructor>
  registerPlugin(pluginName: string, ctor: PluginConstructor): void
  prototype: {
    plugins: Record<string, { destroy(): void }> | null
    initPlugins(): void
    destroyPlugins(): void
  }
}

/**
 * 为目标构造器混入插件注册/初始化/销毁能力
 */
export function pluginTarget(obj: PluginTargetShape): void {
  obj.__plugins = {}

  obj.registerPlugin = function registerPlugin(pluginName: string, ctor: PluginConstructor): void {
    obj.__plugins[pluginName] = ctor
  }

  obj.prototype.initPlugins = function initPlugins(this: { plugins: Record<string, { destroy(): void }> | null }): void {
    this.plugins = this.plugins || {}

    for (const o in obj.__plugins) {
      this.plugins[o] = new obj.__plugins[o](this)
    }
  }

  obj.prototype.destroyPlugins = function destroyPlugins(this: { plugins: Record<string, { destroy(): void }> | null }): void {
    if (!this.plugins) return

    for (const o in this.plugins) {
      this.plugins[o].destroy()
      this.plugins[o] = null as unknown as { destroy(): void }
    }

    this.plugins = null
  }
}

// 原版以 pluginTarget.mixin 调用（别名）
;(pluginTarget as unknown as { mixin: typeof pluginTarget }).mixin = pluginTarget