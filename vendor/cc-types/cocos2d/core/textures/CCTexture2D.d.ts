// Type declarations for src/cocos2d/core/textures/CCTexture2D.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** <p> */
    class Texture2D {
        constructor(...args: any[]);
    }
    interface Texture2D extends cc.Class {
        /** <@readonly> WebGLTexture Object */
        name: WebGLTexture;
        /** <@readonly> Pixel format of the texture */
        pixelFormat: number;
        /** <@readonly> Width in pixels */
        pixelsWidth: number;
        /** <@readonly> Height in pixels */
        pixelsHeight: number;
        /** Content width in points */
        width: number;
        /** Content height in points */
        height: number;
        /** The shader program used by drawAtPoint and drawInRect */
        shaderProgram: cc.GLProgram;
        /** Texture max S */
        maxS: number;
        /** Texture max T */
        maxT: number;
    }
    /** Horizontal center and vertical center. */
    const ALIGN_CENTER: number;
    /** Horizontal center and vertical top. */
    const ALIGN_TOP: number;
    /** Horizontal right and vertical top. */
    const ALIGN_TOP_RIGHT: number;
    /** Horizontal right and vertical center. */
    const ALIGN_RIGHT: number;
    /** Horizontal right and vertical bottom. */
    const ALIGN_BOTTOM_RIGHT: number;
    /** Horizontal center and vertical bottom. */
    const ALIGN_BOTTOM: number;
    /** Horizontal left and vertical bottom. */
    const ALIGN_BOTTOM_LEFT: number;
    /** Horizontal left and vertical center. */
    const ALIGN_LEFT: number;
    /** Horizontal left and vertical top. */
    const ALIGN_TOP_LEFT: number;
    const PVRHaveAlphaPremultiplied_: any;
    namespace Texture2D {
        function _generateGrayTexture(...args: any[]): any;
    }
}
