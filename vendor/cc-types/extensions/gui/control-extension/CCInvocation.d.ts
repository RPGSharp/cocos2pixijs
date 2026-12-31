// Type declarations for src/extensions/gui/control-extension/CCInvocation.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** An Invocation class */
    class Invocation {
        constructor(...args: any[]);
    }
    interface Invocation extends cc.Class {
        ctor(...args: any[]): any;
        getAction(...args: any[]): any;
        getTarget(...args: any[]): any;
        getControlEvent(...args: any[]): any;
        invoke(sender: any, ...args: any[]): any;
    }
}
