// Type declarations for src/cocos2d/core/CCConfiguration.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** cc.configuration is a singleton object which contains some openGL variables */
    class configuration {
        constructor(...args: any[]);
    }
    interface configuration {
        /** OpenGL Max texture size. */
        getMaxTextureSize(...args: any[]): number;
        /** OpenGL Max Modelview Stack Depth. */
        getMaxModelviewStackDepth(...args: any[]): number;
        /** returns the maximum texture units */
        getMaxTextureUnits(...args: any[]): number;
        /** Whether or not the GPU supports NPOT (Non Power Of Two) textures. */
        supportsNPOT(...args: any[]): boolean;
        /** Whether or not PVR Texture Compressed is supported */
        supportsPVRTC(...args: any[]): boolean;
        /** Whether or not ETC Texture Compressed is supported */
        supportsETC(...args: any[]): boolean;
        /** Whether or not S3TC Texture Compressed is supported */
        supportsS3TC(...args: any[]): boolean;
        /** Whether or not ATITC Texture Compressed is supported */
        supportsATITC(...args: any[]): boolean;
        /** Whether or not BGRA8888 textures are supported. */
        supportsBGRA8888(...args: any[]): boolean;
        /** Whether or not glDiscardFramebufferEXT is supported */
        supportsDiscardFramebuffer(...args: any[]): boolean;
        /** Whether or not shareable VAOs are supported. */
        supportsShareableVAO(...args: any[]): boolean;
        /** returns whether or not an OpenGL is supported */
        checkForGLExtension(searchName: string, ...args: any[]): any;
        /** Returns the value of a given key.  If the key is not found, it will return the default value */
        getValue(key: string, default_value?: any, ...args: any[]): any;
        /** Sets a new key/value pair  in the configuration dictionary */
        setValue(key: any, value?: any, ...args: any[]): any;
        /** Dumps the current configuration on the console */
        dumpInfo(...args: any[]): any;
        /** gathers OpenGL / GPU information */
        gatherGPUInfo(...args: any[]): any;
        /** Loads a config file. If the keys are already present, then they are going to be replaced. Otherwise the new keys are added. */
        loadConfigFile(url: any, ...args: any[]): any;
    }
}
