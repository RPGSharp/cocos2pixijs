// Type declarations for src/cocos2d/core/sprites/CCSpriteFrame.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** <p> */
    class SpriteFrame {
        constructor(filename: string | cc.Texture2D, rect?: cc.Rect, rotated?: boolean, offset?: cc.Point, originalSize?: cc.Size, ...args: any[]);
    }
    interface SpriteFrame extends cc.Class {
        /** Returns whether the texture have been loaded */
        textureLoaded(...args: any[]): any;
        /** Add a event listener for texture loaded event.
         * @deprecated since 3.1, please use addEventListener instead */
        addLoadedEventListener(callback: Function, target?: any, ...args: any[]): any;
        /** Gets the rect of the frame in the texture */
        getRectInPixels(...args: any[]): cc.Rect;
        /** Sets the rect of the frame in the texture */
        setRectInPixels(rectInPixels: cc.Rect, ...args: any[]): any;
        /** Returns whether the sprite frame is rotated in the texture. */
        isRotated(...args: any[]): boolean;
        /** Set whether the sprite frame is rotated in the texture. */
        setRotated(bRotated: boolean, ...args: any[]): any;
        /** Returns the rect of the sprite frame in the texture */
        getRect(...args: any[]): cc.Rect;
        /** Sets the rect of the sprite frame in the texture */
        setRect(rect: cc.Rect, ...args: any[]): any;
        /** Returns the offset of the sprite frame in the texture in pixel */
        getOffsetInPixels(...args: any[]): cc.Point;
        /** Sets the offset of the sprite frame in the texture in pixel */
        setOffsetInPixels(offsetInPixels: cc.Point, ...args: any[]): any;
        /** Returns the original size of the trimmed image */
        getOriginalSizeInPixels(...args: any[]): cc.Size;
        /** Sets the original size of the trimmed image */
        setOriginalSizeInPixels(sizeInPixels: cc.Size, ...args: any[]): any;
        /** Returns the original size of the trimmed image */
        getOriginalSize(...args: any[]): cc.Size;
        /** Sets the original size of the trimmed image */
        setOriginalSize(sizeInPixels: cc.Size, ...args: any[]): any;
        /** Returns the texture of the frame */
        getTexture(...args: any[]): cc.Texture2D;
        /** Sets the texture of the frame, the texture is retained automatically */
        setTexture(texture: cc.Texture2D, ...args: any[]): any;
        /** Returns the offset of the frame in the texture */
        getOffset(...args: any[]): cc.Point;
        /** Sets the offset of the frame in the texture */
        setOffset(offsets: cc.Point, ...args: any[]): any;
        /** Clone the sprite frame */
        clone(...args: any[]): cc.SpriteFrame;
        /** Copy the sprite frame */
        copyWithZone(...args: any[]): cc.SpriteFrame;
        /** Copy the sprite frame */
        copy(...args: any[]): cc.SpriteFrame;
        /** Initializes SpriteFrame with Texture, rect, rotated, offset and originalSize in pixels.<br/> */
        initWithTexture(texture: string | cc.Texture2D, rect?: cc.Rect, rotated?: boolean, offset?: cc.Point, originalSize?: cc.Size, ...args: any[]): boolean;
        ctor(...args: any[]): any;
    }
    namespace SpriteFrame {
        /** <p>
         * @deprecated since v3.0, please use new construction instead */
        function create(filename: string | cc.Texture2D, rect?: cc.Rect, rotated?: boolean, offset?: cc.Point, originalSize?: cc.Size, ...args: any[]): cc.SpriteFrame;
        /** @deprecated since v3.0, please use new construction instead */
        function createWithTexture(...args: any[]): any;
        function _frameWithTextureForCanvas(...args: any[]): any;
    }
}
