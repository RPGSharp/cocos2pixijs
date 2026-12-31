// Type declarations for src/cocos2d/core/sprites/CCBakeSprite.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** cc.BakeSprite is a type of sprite that will be cached. */
    class BakeSprite {
        constructor(...args: any[]);
    }
    interface BakeSprite extends cc.Sprite {
        /** reset the cache canvas size */
        resetCanvasSize(sizeOrWidth: cc.Size | number, height?: number, ...args: any[]): any;
        ctor(...args: any[]): any;
        getCacheContext(...args: any[]): any;
        getCacheCanvas(...args: any[]): any;
    }
}
