// Type declarations for src/cocos2d/shaders/CCShaderCache.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** cc.shaderCache is a singleton object that stores manages GL shaders */
    class shaderCache {
        constructor(...args: any[]);
    }
    interface shaderCache {
        TYPE_POSITION_TEXTURECOLOR: number;
        TYPE_POSITION_TEXTURECOLOR_ALPHATEST: number;
        TYPE_POSITION_COLOR: number;
        TYPE_POSITION_TEXTURE: number;
        TYPE_POSITION_TEXTURE_UCOLOR: number;
        TYPE_POSITION_TEXTURE_A8COLOR: number;
        TYPE_POSITION_UCOLOR: number;
        TYPE_POSITION_LENGTH_TEXTURECOLOR: number;
        TYPE_SPRITE_POSITION_TEXTURECOLOR: number;
        TYPE_SPRITE_POSITION_TEXTURECOLOR_ALPHATEST: number;
        TYPE_SPRITE_POSITION_COLOR: number;
        TYPE_SPRITE_POSITION_TEXTURECOLOR_GRAY: number;
        TYPE_MAX: number;
        /** loads the default shaders */
        loadDefaultShaders(...args: any[]): any;
        /** reload the default shaders */
        reloadDefaultShaders(...args: any[]): any;
        /** returns a GL program for a given key */
        programForKey(key: string, ...args: any[]): any;
        /** returns a GL program for a shader name */
        getProgram(shaderName: string, ...args: any[]): cc.GLProgram;
        /** adds a CCGLProgram to the cache for a given name */
        addProgram(program: cc.GLProgram, key?: string, ...args: any[]): any;
    }
}
