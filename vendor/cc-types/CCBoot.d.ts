// Type declarations for src/CCBoot.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** Async Pool class, a helper of cc.async */
    class AsyncPool {
        constructor(srcObj: any, limit?: number, iterator?: Function, onEnd?: Function, target?: any, ...args: any[]);
    }
    interface AsyncPool {}
    class async {
        constructor(...args: any[]);
    }
    interface async {
        /** Do tasks series. */
        series(tasks: any, cb?: Function, target?: any, ...args: any[]): cc.AsyncPool;
        /** Do tasks parallel. */
        parallel(tasks: any, cb?: Function, target?: any, ...args: any[]): cc.AsyncPool;
        /** Do tasks waterfall. */
        waterfall(tasks: any, cb?: Function, target?: any, ...args: any[]): cc.AsyncPool;
        /** Do tasks by iterator. */
        map(tasks: any, iterator?: any, callback?: Function, target?: any, ...args: any[]): cc.AsyncPool;
        /** Do tasks by iterator limit. */
        mapLimit(tasks: any, limit?: number, iterator?: Function, cb?: Function, target?: any, ...args: any[]): any;
    }
    class path {
        constructor(...args: any[]);
    }
    interface path {
        /** Join strings to be a path. */
        join(...args: any[]): any;
        /** Get the ext name of a path. */
        extname(pathStr: any, ...args: any[]): any;
        /** Get the main name of a file name */
        mainFileName(fileName: any, ...args: any[]): any;
        /** Get the file name of a file path. */
        basename(pathStr: any, extname?: any, ...args: any[]): any;
        /** Get dirname of a file path. */
        dirname(pathStr: any, ...args: any[]): any;
        /** Change extname of a file path. */
        changeExtname(pathStr: any, extname?: any, ...args: any[]): any;
        /** Change file name of a file path. */
        changeBasename(pathStr: string, basename?: string, isSameExt?: boolean, ...args: any[]): any;
    }
    class Loader {
        constructor(...args: any[]);
    }
    interface Loader {
        /** Root path of resources. */
        resPath: string;
        /** Root path of audio resources */
        audioPath: string;
        /** Cache for data loaded. */
        cache: any;
        /** Get XMLHttpRequest. */
        getXMLHttpRequest(...args: any[]): XMLHttpRequest;
        /** Load js files. */
        loadJs(baseDir?: any, jsList?: any, cb?: Function, ...args: any[]): any;
        /** Load js width loading image. */
        loadJsWithImg(baseDir?: any, jsList?: any, cb?: Function, ...args: any[]): any;
        /** Load a single resource as txt. */
        loadTxt(url: any, cb?: Function, ...args: any[]): any;
        /** Load a single resource as json. */
        loadJson(url: any, cb?: Function, ...args: any[]): any;
        /** Load a single image. */
        loadImg(url: any, option?: any, callback?: Function, img?: any, ...args: any[]): HTMLImageElement;
        /** Get url with basePath. */
        getUrl(basePath: any, url?: any, ...args: any[]): any;
        /** Load resources then call the callback. */
        load(resources: any, option?: Function, loadCallback?: any, ...args: any[]): cc.AsyncPool;
        /** <p> */
        loadAliases(url: string, callback?: Function, ...args: any[]): any;
        /** Register a resource loader into loader. */
        register(extNames: any, loader?: Function, ...args: any[]): any;
        /** Get resource data by url. */
        getRes(url: any, ...args: any[]): any;
        /** Get aliase by url. */
        _getAliase(url: any, ...args: any[]): any;
        /** Release the cache of resource by url. */
        release(url: any, ...args: any[]): any;
        /** Resource cache of all resources. */
        releaseAll(...args: any[]): any;
        isLoading(url: any, ...args: any[]): any;
        loadCsb(url: any, cb?: any, ...args: any[]): any;
    }
    class sys {
        constructor(...args: any[]);
    }
    interface sys {
        /** English language code */
        LANGUAGE_ENGLISH: number;
        /** Chinese language code */
        LANGUAGE_CHINESE: number;
        /** French language code */
        LANGUAGE_FRENCH: number;
        /** Italian language code */
        LANGUAGE_ITALIAN: number;
        /** German language code */
        LANGUAGE_GERMAN: number;
        /** Spanish language code */
        LANGUAGE_SPANISH: number;
        /** Spanish language code */
        LANGUAGE_DUTCH: number;
        /** Russian language code */
        LANGUAGE_RUSSIAN: number;
        /** Korean language code */
        LANGUAGE_KOREAN: number;
        /** Japanese language code */
        LANGUAGE_JAPANESE: number;
        /** Hungarian language code */
        LANGUAGE_HUNGARIAN: number;
        /** Portuguese language code */
        LANGUAGE_PORTUGUESE: number;
        /** Arabic language code */
        LANGUAGE_ARABIC: number;
        /** Norwegian language code */
        LANGUAGE_NORWEGIAN: number;
        /** Polish language code */
        LANGUAGE_POLISH: number;
        /** Unknown language code */
        LANGUAGE_UNKNOWN: number;
        OS_IOS: any;
        OS_ANDROID: any;
        OS_WINDOWS: any;
        OS_MARMALADE: any;
        OS_LINUX: any;
        OS_BADA: any;
        OS_BLACKBERRY: any;
        OS_OSX: any;
        OS_WP8: any;
        OS_WINRT: any;
        OS_UNKNOWN: any;
        MOBILE_BROWSER: number;
        DESKTOP_BROWSER: number;
        /** Is native ? Always false in the web-only engine. */
        isNative: boolean;
        /** Indicate whether system is mobile system */
        isMobile: boolean;
        /** Indicate the running platform */
        platform: number;
        /** Indicate the current language of the running system */
        language: string;
        /** Indicate the running os name */
        os: string;
        /** Indicate the running os version string */
        osVersion: string;
        /** Indicate the running os main version number */
        osMainVersion: number;
        /** Indicate the running browser type */
        browserType: string;
        /** Indicate the running browser version */
        browserVersion: string;
        /** Indicate the real pixel resolution of the whole game window */
        windowPixelResolution: cc.Size;
        /** cc.sys.localStorage is a local storage component. */
        localStorage: any;
        /** The capabilities of the current platform */
        capabilities: any;
        /** Check whether an object is valid, it will return true if the object exists */
        isObjectValid(obj: any, ...args: any[]): any;
        /** Dump system informations */
        dump(...args: any[]): any;
        /** Open a url in browser */
        openURL(url: string, ...args: any[]): any;
        /** Get the number of milliseconds elapsed since 1 January 1970 00:00:00 UTC. */
        now(...args: any[]): number;
    }
    /** An object to boot the game. */
    class game {
        constructor(...args: any[]);
    }
    interface game {
        /** Event that is fired when the game is hidden. */
        EVENT_HIDE: any;
        /** Event that is fired when the game is shown. */
        EVENT_SHOW: any;
        /** Event that is fired when the game is resized. */
        EVENT_RESIZE: any;
        /** Event that is fired when the renderer is done being initialized. */
        EVENT_RENDERER_INITED: any;
        /** @constant {Number} */
        RENDER_TYPE_CANVAS: any;
        /** @constant {Number} */
        RENDER_TYPE_WEBGL: any;
        /** @constant {Number} */
        RENDER_TYPE_OPENGL: any;
        /** Keys found in project.json. */
        CONFIG_KEY: any;
        /** The outer frame of the game canvas, parent of cc.container */
        frame: any;
        /** The container of game canvas, equals to cc.container */
        container: any;
        /** The canvas of the game, equals to cc._canvas */
        canvas: any;
        /** Config of game */
        config: any;
        /** Callback when the scripts of engine have been load. */
        onStart: Function | null;
        /** Callback when game exits. */
        onStop: Function | null;
        /** Set frameRate of game. */
        setFrameRate(frameRate: any, ...args: any[]): any;
        /** Run the game frame by frame. */
        step(...args: any[]): any;
        /** Pause the game. */
        pause(...args: any[]): any;
        /** Resume the game from pause. */
        resume(...args: any[]): any;
        /** Check whether the game is paused. */
        isPaused(...args: any[]): any;
        /** Restart game. */
        restart(...args: any[]): any;
        /** End game, it will close the game window */
        end(...args: any[]): any;
        /** Prepare game. */
        prepare(cb: any, ...args: any[]): any;
        /** Run game with configuration object and onStart function. */
        run(config?: any, onStart?: any, ...args: any[]): any;
    }
    namespace game {
        const DEBUG_MODE_NONE: any;
        const DEBUG_MODE_INFO: any;
        const DEBUG_MODE_WARN: any;
        const DEBUG_MODE_ERROR: any;
        const DEBUG_MODE_INFO_FOR_WEB_PAGE: any;
        const DEBUG_MODE_WARN_FOR_WEB_PAGE: any;
        const DEBUG_MODE_ERROR_FOR_WEB_PAGE: any;
    }
    /** Iterate over an object or an array, executing a function for each matched element. */
    function each(obj: any, iterator?: Function, context?: any, ...args: any[]): any;
    /** Copy all of the properties in source objects to target object and return the target object. */
    function extend(target: any, ...args: any[]): any;
    /** Another way to subclass: Using Google Closure. */
    function inherits(childCtor: Function, parentCtor?: Function, ...args: any[]): any;
    /** Check the obj whether is function or not */
    function isFunction(obj: any, ...args: any[]): any;
    /** Check the obj whether is number or not */
    function isNumber(obj: any, ...args: any[]): any;
    /** Check the obj whether is string or not */
    function isString(obj: any, ...args: any[]): any;
    /** Check the obj whether is array or not */
    function isArray(obj: any, ...args: any[]): any;
    /** Check the obj whether is undefined or not */
    function isUndefined(obj: any, ...args: any[]): any;
    /** Check the obj whether is object or not */
    function isObject(obj: any, ...args: any[]): any;
    /** Check the url whether cross origin */
    function isCrossOrigin(url: string, ...args: any[]): any;
    /** A string tool to construct a string with format string. */
    function formatStr(...args: any[]): string;
    function create3DContext(...args: any[]): any;
    function initEngine(...args: any[]): any;
    /** drawing primitive of game engine */
    const _drawingUtil: any;
    /** main Canvas 2D/3D Context of game engine */
    const _renderContext: CanvasRenderingContext2D | WebGLRenderingContext;
    /** Main canvas of game engine */
    const _canvas: HTMLCanvasElement;
    /** The element contains the game canvas */
    const container: HTMLDivElement;
    /** Singleton instance of cc.Loader. */
    const loader: cc.Loader;
    /** cc.view is the shared view object. */
    const view: cc.EGLView;
    const director: cc.Director;
    /** cc.winSize is the alias object for the size of the current game window. */
    const winSize: cc.Size;
    const _LogInfos: any;
    const _supportRender: any;
    const _engineLoaded: any;
    const glExt: any;
    class cc {
        constructor(...args: any[]);
    }
    interface cc {
        /** Resource loading management. Created by in CCBoot.js as a singleton */
        "cc.Loader": any;
    }
    namespace game {
        namespace canvas {
            function oncontextmenu(...args: any[]): any;
        }
    }
}
