// Type declarations for src/cocos2d/core/textures/TexturesWebGL.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    interface Texture2D {
        /** constructor of cc.Texture2D */
        ctor(...args: any[]): any;
        /** release texture */
        releaseTexture(...args: any[]): any;
        /** pixel format of the texture */
        getPixelFormat(...args: any[]): number;
        /** width in pixels */
        getPixelsWide(...args: any[]): number;
        /** height in pixels */
        getPixelsHigh(...args: any[]): number;
        /** get WebGLTexture Object */
        getName(...args: any[]): WebGLTexture;
        /** content size */
        getContentSize(...args: any[]): cc.Size;
        /** get content size in pixels */
        getContentSizeInPixels(...args: any[]): cc.Size;
        /** texture max S */
        getMaxS(...args: any[]): number;
        /** set texture max S */
        setMaxS(maxS: number, ...args: any[]): any;
        /** get texture max T */
        getMaxT(...args: any[]): number;
        /** set texture max T */
        setMaxT(maxT: number, ...args: any[]): any;
        /** return shader program used by drawAtPoint and drawInRect */
        getShaderProgram(...args: any[]): cc.GLProgram;
        /** set shader program used by drawAtPoint and drawInRect */
        setShaderProgram(shaderProgram: cc.GLProgram, ...args: any[]): any;
        /** whether or not the texture has their Alpha premultiplied */
        hasPremultipliedAlpha(...args: any[]): boolean;
        /** whether or not use mipmap */
        hasMipmaps(...args: any[]): boolean;
        /** description */
        description(...args: any[]): any;
        /** These functions are needed to create mutable textures */
        releaseData(data: any[], ...args: any[]): any;
        /** Intializes with a texture2d with data */
        initWithData(data: any[], pixelFormat?: number, pixelsWide?: number, pixelsHigh?: number, contentSize?: cc.Size, ...args: any[]): boolean;
        /** draws a texture at a given point */
        drawAtPoint(point: cc.Point, ...args: any[]): any;
        /** draws a texture inside a rect */
        drawInRect(rect: cc.Rect, ...args: any[]): any;
        /** Initializes a texture from a UIImage object */
        initWithImage(uiImage: any, ...args: any[]): boolean;
        /** init with HTML element */
        initWithElement(element: HTMLImageElement | HTMLCanvasElement, ...args: any[]): any;
        /** HTMLElement Object getter */
        getHtmlElementObj(...args: any[]): HTMLElement;
        /** whether texture is loaded */
        isLoaded(...args: any[]): boolean;
        /** handler of texture loaded event */
        handleLoadedTexture(premultiplied?: boolean, ...args: any[]): any;
        /** Initializes a texture from a string with dimensions, alignment, font name and font size (note: initWithString does not support on HTML5) */
        initWithString(text: string, fontName?: string | cc.FontDefinition, fontSize?: number, dimensions?: cc.Size, hAlignment?: number, vAlignment?: number, ...args: any[]): boolean;
        /** Initializes a texture from a ETC file  (note: initWithETCFile does not support on HTML5) */
        initWithETCFile(file: string, ...args: any[]): boolean;
        /** Initializes a texture from a PVR file */
        initWithPVRFile(file: string, ...args: any[]): boolean;
        /** Initializes a texture from a PVRTC buffer */
        initWithPVRTCData(data: any[], level?: number, bpp?: number, hasAlpha?: boolean, length?: number, pixelFormat?: number, ...args: any[]): boolean;
        /** sets the min filter, mag filter, wrap s and wrap t texture parameters. <br/> */
        setTexParameters(texParams: any, magFilter?: number, wrapS?: number, wrapT?: number, ...args: any[]): any;
        /** sets antialias texture parameters:              <br/> */
        setAntiAliasTexParameters(...args: any[]): any;
        /** sets alias texture parameters: */
        setAliasTexParameters(...args: any[]): any;
        /** Generates mipmap images for the texture.<br/> */
        generateMipmap(...args: any[]): any;
        /** returns the pixel format. */
        stringForFormat(...args: any[]): string;
        /** returns the bits-per-pixel of the in-memory OpenGL texture */
        bitsPerPixelForFormat(format: any, ...args: any[]): number;
        /** add listener for loaded event
         * @deprecated since 3.1, please use addEventListener instead */
        addLoadedEventListener(callback: Function, target?: cc.Node, ...args: any[]): any;
        /** remove listener from listeners by target */
        removeLoadedEventListener(target: cc.Node, ...args: any[]): any;
        keepData(data: any, length?: any, ...args: any[]): any;
    }
    interface TextureAtlas {
        /** <p>Draws n quads from an index (offset). <br /> */
        drawNumberOfQuads(n: number, start?: number, ...args: any[]): any;
        /** <p>Returns a Texture2D object given an file image <br /> */
        addImage(url: string, cb?: Function, target?: any, ...args: any[]): cc.Texture2D;
    }
    namespace _tmp {
        /** ************************************************************************* */
        function WebGLTexture2D(...args: any[]): any;
        function WebGLTextureAtlas(...args: any[]): any;
        function WebGLTextureCache(...args: any[]): any;
    }
}
