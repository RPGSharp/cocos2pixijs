// Type declarations for src/cocos2d/render-texture/CCRenderTexture.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** cc.RenderTexture is a generic rendering target. To render things into it,<br/> */
    class RenderTexture {
        constructor(...args: any[]);
    }
    interface RenderTexture extends cc.Node {
        /** The sprite. */
        sprite: cc.Sprite;
        /** Code for "auto" update. */
        clearFlags: cc.Sprite;
        /** Clear depth value. */
        clearDepthVal: number;
        /** Indicate auto draw mode activate or not. */
        autoDraw: boolean;
        /** Clear stencil value. */
        clearStencilVal: number;
        /** Clear color value, valid only when "autoDraw" is true. */
        clearColorVal: cc.Color;
        /** creates a RenderTexture object with width and height in Points and a pixel format, only RGB and RGBA formats are valid */
        ctor(...args: any[]): any;
        /** Clear RenderTexture. */
        cleanup(...args: any[]): any;
        /** Gets the sprite */
        getSprite(...args: any[]): cc.Sprite;
        /** Set the sprite */
        setSprite(sprite: cc.Sprite, ...args: any[]): any;
        /** Used for grab part of screen to a texture. */
        setVirtualViewport(rtBegin: cc.Point, fullRect?: cc.Rect, fullViewport?: cc.Rect, ...args: any[]): any;
        /** Initializes the instance of cc.RenderTexture */
        initWithWidthAndHeight(width: number, height?: number, format?: any, depthStencilFormat?: number, ...args: any[]): boolean;
        /** starts grabbing */
        begin(...args: any[]): any;
        /** starts rendering to the texture while clearing the texture first.<br/> */
        beginWithClear(r: number, g?: number, b?: number, a?: number, depthValue?: number, stencilValue?: number, ...args: any[]): any;
        /** ends grabbing */
        end(...args: any[]): any;
        /** clears the texture with a color */
        clear(r: number | cc.Rect, g?: number, b?: number, a?: number, ...args: any[]): any;
        /** clears the texture with rect. */
        clearRect(x: any, y?: any, width?: any, height?: any, ...args: any[]): any;
        /** clears the texture with a specified depth value */
        clearDepth(depthValue: number, ...args: any[]): any;
        /** clears the texture with a specified stencil value */
        clearStencil(stencilValue: number, ...args: any[]): any;
        /** Valid flags: GL_COLOR_BUFFER_BIT, GL_DEPTH_BUFFER_BIT, GL_STENCIL_BUFFER_BIT. They can be OR'ed. Valid when "autoDraw is YES. */
        getClearFlags(...args: any[]): number;
        /** Set the clearFlags */
        setClearFlags(clearFlags: number, ...args: any[]): any;
        /** Clear color value. Valid only when "autoDraw" is true. */
        getClearColor(...args: any[]): cc.Color;
        /** Set the clear color value. Valid only when "autoDraw" is true. */
        setClearColor(clearColor: cc.Color, ...args: any[]): any;
        /** Value for clearDepth. Valid only when autoDraw is true. */
        getClearDepth(...args: any[]): number;
        /** Set value for clearDepth. Valid only when autoDraw is true. */
        setClearDepth(clearDepth: number, ...args: any[]): any;
        /** Value for clear Stencil. Valid only when autoDraw is true */
        getClearStencil(...args: any[]): number;
        /** Set value for clear Stencil. Valid only when autoDraw is true */
        setClearStencil(clearStencil: any, ...args: any[]): number;
        /** When enabled, it will render its children into the texture automatically. Disabled by default for compatibility reasons. <br/> */
        isAutoDraw(...args: any[]): boolean;
        /** When enabled, it will render its children into the texture automatically. Disabled by default for compatibility reasons. <br/> */
        setAutoDraw(autoDraw: any, ...args: any[]): boolean;
        visit(parent?: any, ...args: any[]): any;
    }
    function NextPOT(x: number, ...args: any[]): number;
    /** enum for jpg */
    const IMAGE_FORMAT_JPEG: number;
    /** enum for png */
    const IMAGE_FORMAT_PNG: number;
    /** enum for raw */
    const IMAGE_FORMAT_RAWDATA: number;
    namespace RenderTexture {
        /** creates a RenderTexture object with width and height in Points and a pixel format, only RGB and RGBA formats are valid
         * @deprecated since v3.0 please use new cc.RenderTexture() instead. */
        function create(width: number, height?: number, format?: any, depthStencilFormat?: number, ...args: any[]): cc.RenderTexture;
    }
}
