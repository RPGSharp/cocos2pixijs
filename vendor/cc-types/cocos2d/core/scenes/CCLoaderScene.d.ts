// Type declarations for src/cocos2d/core/scenes/CCLoaderScene.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** <p>cc.LoaderScene is a scene that you can load it when you loading files</p> */
    class LoaderScene {
        constructor(...args: any[]);
    }
    interface LoaderScene extends cc.Scene {
        /** Contructor of cc.LoaderScene */
        init(...args: any[]): any;
        /** custom onEnter */
        onEnter(...args: any[]): any;
        /** custom onExit */
        onExit(...args: any[]): any;
        /** init with resources */
        initWithResources(resources: any[], cb?: Function | string, target?: any, ...args: any[]): any;
    }
    namespace LoaderScene {
        /** <p>cc.LoaderScene.preload can present a loaderScene with download progress.</p> */
        function preload(...args: any[]): any;
    }
}
