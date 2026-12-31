// Type declarations for src/extensions/cocostudio/armature/utils/CCSpriteFrameCacheHelper.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccs {
    /** ccs.spriteFrameCacheHelper is a singleton object, it's a sprite frame cache helper */
    class spriteFrameCacheHelper {
        constructor(...args: any[]);
    }
    interface spriteFrameCacheHelper {
        /** Adds sprite frame from file */
        addSpriteFrameFromFile(plistPath: any, imagePath?: any, ...args: any[]): any;
        /** Returns texture atlas with texture. */
        getTextureAtlasWithTexture(texture: any, ...args: any[]): any;
        /** Clear the sprite frame cache's data. */
        clear(...args: any[]): any;
    }
}
