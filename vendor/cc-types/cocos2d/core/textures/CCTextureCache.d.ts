// Type declarations for src/cocos2d/core/textures/CCTextureCache.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** cc.textureCache is a singleton object, it's the global cache for cc.Texture2D */
    class textureCache {
        constructor(...args: any[]);
    }
    interface textureCache {
        /** <p> */
        addPVRTCImage(filename: string, ...args: any[]): cc.Texture2D;
        /** <p> */
        addETCImage(filename: string, ...args: any[]): cc.Texture2D;
        /** Description */
        description(...args: any[]): string;
        /** Returns an already created texture. Returns null if the texture doesn't exist. */
        textureForKey(textureKeyName: string, ...args: any[]): any;
        /** Returns an already created texture. Returns null if the texture doesn't exist. */
        getTextureForKey(textureKeyName: string, ...args: any[]): any;
        getKeyByTexture(texture: HTMLImageElement, ...args: any[]): any;
        getTextureColors(texture: HTMLImageElement, ...args: any[]): any[];
        /** <p>Returns a Texture2D object given an PVR filename<br /> */
        addPVRImage(path: string, ...args: any[]): cc.Texture2D;
        /** <p>Purges the dictionary of loaded textures. <br /> */
        removeAllTextures(...args: any[]): any;
        /** Deletes a texture from the cache given a texture */
        removeTexture(texture: HTMLImageElement, ...args: any[]): any;
        /** Deletes a texture from the cache given a its key name */
        removeTextureForKey(textureKeyName: string, ...args: any[]): any;
        /** Cache the image data */
        cacheImage(path: string, texture?: HTMLImageElement | HTMLCanvasElement, ...args: any[]): any;
        /** <p>Returns a Texture2D object given an UIImage image<br /> */
        addUIImage(image: HTMLImageElement | HTMLCanvasElement, key?: string, ...args: any[]): cc.Texture2D;
        /** <p>Output to cc.log the current contents of this TextureCache <br /> */
        dumpCachedTextureInfo(...args: any[]): any;
    }
}
