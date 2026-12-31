// Type declarations for src/cocos2d/core/sprites/CCSpriteFrameCache.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** <p> */
    class spriteFrameCache {
        constructor(...args: any[]);
    }
    interface spriteFrameCache {
        /** <p> */
        addSpriteFrames(url: string, texture?: any, ...args: any[]): any;
        /** <p> */
        addSpriteFrame(frame: cc.SpriteFrame, frameName?: string, ...args: any[]): any;
        /** <p> */
        removeSpriteFrames(...args: any[]): any;
        /** Deletes an sprite frame from the sprite frame cache. */
        removeSpriteFrameByName(name: string, ...args: any[]): any;
        /** <p> */
        removeSpriteFramesFromFile(url: string, ...args: any[]): any;
        /** <p> */
        removeSpriteFramesFromTexture(texture: HTMLImageElement | HTMLCanvasElement | cc.Texture2D, ...args: any[]): any;
        /** <p> */
        getSpriteFrame(name: string, ...args: any[]): cc.SpriteFrame;
    }
}
