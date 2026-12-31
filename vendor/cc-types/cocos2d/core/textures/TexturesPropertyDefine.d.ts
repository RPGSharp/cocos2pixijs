// Type declarations for src/cocos2d/core/textures/TexturesPropertyDefine.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    namespace Texture2D {
        const PIXEL_FORMAT_RGBA8888: number;
        const PIXEL_FORMAT_RGB888: number;
        const PIXEL_FORMAT_RGB565: number;
        const PIXEL_FORMAT_A8: number;
        const PIXEL_FORMAT_I8: number;
        const PIXEL_FORMAT_AI88: number;
        const PIXEL_FORMAT_RGBA4444: number;
        const PIXEL_FORMAT_RGB5A1: number;
        const PIXEL_FORMAT_PVRTC4: number;
        const PIXEL_FORMAT_PVRTC2: number;
        const PIXEL_FORMAT_DEFAULT: number;
    }
    interface TextureAtlas {
        size: cc.Size;
    }
    namespace _tmp {
        /** ************************************************************************* */
        function PrototypeTexture2D(...args: any[]): any;
        function PrototypeTextureAtlas(...args: any[]): any;
    }
}
