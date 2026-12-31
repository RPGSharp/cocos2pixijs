// Type declarations for src/extensions/runtime/CCLoaderLayer.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    class LoaderLayer {
        constructor(...args: any[]);
    }
    interface LoaderLayer extends cc.Layer {
        ctor(...args: any[]): any;
        onEnter(...args: any[]): any;
        onExit(...args: any[]): any;
        initView(...args: any[]): any;
        setTipsString(str: any, ...args: any[]): any;
        getProgressBar(...args: any[]): any;
        getTipsLabel(...args: any[]): any;
        getLogoSprite(...args: any[]): any;
        getTitleSprite(...args: any[]): any;
        updateGroup(groupname: any, callback?: any, target?: any, ...args: any[]): any;
    }
    class Dialog {
        constructor(...args: any[]);
    }
    interface Dialog extends cc.Layer {
        ctor(...args: any[]): any;
        setConfig(config: any, ...args: any[]): any;
        initView(...args: any[]): any;
        onEnter(...args: any[]): any;
        onExit(...args: any[]): any;
    }
    function _NetworkErrorDialog(...args: any[]): any;
    namespace LoaderLayer {
        function preload(...args: any[]): any;
        function setUseDefaultSource(...args: any[]): any;
        function setConfig(...args: any[]): any;
        function _initData(...args: any[]): any;
        const _config: any;
        const _useDefaultSource: any;
        const _isDefaultProgress: any;
        const groups: any;
    }
    namespace Dialog {
        function _clearDialog(...args: any[]): any;
        function show(...args: any[]): any;
        function setUseDefaultSource(...args: any[]): any;
        function setConfig(...args: any[]): any;
        function _initData(...args: any[]): any;
        const _dialog: cc.Dialog;
        const _useDefaultSource: any;
        const _defaultConfig: any;
    }
    namespace _NetworkErrorDialog {
        function _show(...args: any[]): any;
        function _setConfig(...args: any[]): any;
        const _config: any;
    }
    namespace runtime {
        function setOption(...args: any[]): any;
    }
    namespace network {
        const type: any;
        const preloadstatus: any;
    }
}
