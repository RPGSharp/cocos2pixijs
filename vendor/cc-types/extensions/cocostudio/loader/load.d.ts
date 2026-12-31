// Type declarations for src/extensions/cocostudio/loader/load.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccs {
    class _parser {
        constructor(...args: any[]);
    }
    interface _parser extends cc.Class {
        ctor(...args: any[]): any;
        getClass(json: any, ...args: any[]): any;
        getNodeJson(json: any, ...args: any[]): any;
        parse(file: any, json?: any, resourcePath?: any, ...args: any[]): any;
        pretreatment(json: any, resourcePath?: any, file?: any, ...args: any[]): any;
        deferred(json: any, resourcePath?: any, node?: any, file?: any, ...args: any[]): any;
        parseNode(json: any, resourcePath?: any, ...args: any[]): any;
        registerParser(widget: any, parse?: any, ...args: any[]): any;
    }
    /** Analysis of studio JSON file */
    function load(file: string, path?: string, ...args: any[]): any;
    /** Analysis of studio JSON file and layout ui widgets by visible size. */
    function loadWithVisibleSize(file: string, path?: string, ...args: any[]): any;
    /** ************************************************************************* */
    const _load: any;
    const actionTimelineCache: any;
    const csLoader: any;
    namespace load {
        const validate: any;
        const preload: any;
    }
}
