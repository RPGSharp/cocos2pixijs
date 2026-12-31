// Type declarations for src/cocos2d/core/sprites/CCAnimationCache.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** <p> */
    class animationCache {
        constructor(...args: any[]);
    }
    interface animationCache {
        /** Adds a cc.Animation with a name. */
        addAnimation(animation: cc.Animation, name?: string, ...args: any[]): any;
        /** Deletes a cc.Animation from the cache. */
        removeAnimation(name: string, ...args: any[]): any;
        /** <p> */
        getAnimation(name: string, ...args: any[]): cc.Animation;
        /** <p> */
        addAnimations(plist: string, ...args: any[]): any;
    }
}
