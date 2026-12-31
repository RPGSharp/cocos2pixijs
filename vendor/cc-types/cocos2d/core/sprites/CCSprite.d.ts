// Type declarations for src/cocos2d/core/sprites/CCSprite.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** <p>cc.Sprite is a 2d image ( http://en.wikipedia.org/wiki/Sprite_(computer_graphics) )  <br/> */
    class Sprite {
        constructor(fileName: string | cc.SpriteFrame | HTMLImageElement | cc.Texture2D, rect?: cc.Rect, rotated?: boolean, ...args: any[]);
    }
    interface Sprite extends cc.Node {
        /** Indicates whether the sprite needs to be updated. */
        dirty: boolean;
        /** Indicates whether or not the sprite is flipped on x axis. */
        flippedX: boolean;
        /** Indicates whether or not the sprite is flipped on y axis. */
        flippedY: boolean;
        /** <@readonly> The offset position on x axis of the sprite in texture. Calculated automatically by editors like Zwoptex. */
        offsetX: number;
        /** <@readonly> The offset position on x axis of the sprite in texture. Calculated automatically by editors like Zwoptex. */
        offsetY: number;
        /** The index used on the TextureAtlas. */
        atlasIndex: number;
        /** Texture used to render the sprite. */
        texture: cc.Texture2D;
        /** <@readonly> Indicate whether the texture rectangle is rotated. */
        textureRectRotated: boolean;
        /** The weak reference of the cc.TextureAtlas when the sprite is rendered using via cc.SpriteBatchNode. */
        textureAtlas: cc.TextureAtlas;
        /** The batch node object if this sprite is rendered by cc.SpriteBatchNode. */
        batchNode: cc.SpriteBatchNode;
        /** <@readonly> The quad (tex coords, vertex coords and color) information. */
        quad: cc.V3F_C4B_T2F_Quad;
        /** Returns whether the texture have been loaded */
        textureLoaded(...args: any[]): any;
        /** Add a event listener for texture loaded event.
         * @deprecated since 3.1, please use addEventListener instead */
        addLoadedEventListener(callback: Function, target?: any, ...args: any[]): any;
        /** Returns whether or not the Sprite needs to be updated in the Atlas */
        isDirty(...args: any[]): boolean;
        /** Makes the sprite to be updated in the Atlas. */
        setDirty(bDirty: boolean, ...args: any[]): any;
        /** Returns whether or not the texture rectangle is rotated. */
        isTextureRectRotated(...args: any[]): boolean;
        /** Returns the index used on the TextureAtlas. */
        getAtlasIndex(...args: any[]): number;
        /** Sets the index used on the TextureAtlas. */
        setAtlasIndex(atlasIndex: number, ...args: any[]): any;
        /** Returns the rect of the cc.Sprite in points */
        getTextureRect(...args: any[]): cc.Rect;
        /** Returns the weak reference of the cc.TextureAtlas when the sprite is rendered using via cc.SpriteBatchNode */
        getTextureAtlas(...args: any[]): cc.TextureAtlas;
        /** Sets the weak reference of the cc.TextureAtlas when the sprite is rendered using via cc.SpriteBatchNode */
        setTextureAtlas(textureAtlas: cc.TextureAtlas, ...args: any[]): any;
        /** Returns the offset position of the sprite. Calculated automatically by editors like Zwoptex. */
        getOffsetPosition(...args: any[]): cc.Point;
        /** Returns the blend function */
        getBlendFunc(...args: any[]): cc.BlendFunc;
        /** Initializes a sprite with a SpriteFrame. The texture and rect in SpriteFrame will be applied on this sprite.<br/> */
        initWithSpriteFrame(spriteFrame: cc.SpriteFrame, ...args: any[]): boolean;
        /** Initializes a sprite with a sprite frame name. <br/> */
        initWithSpriteFrameName(spriteFrameName: string, ...args: any[]): boolean;
        /** Tell the sprite to use batch node render. */
        useBatchNode(batchNode: cc.SpriteBatchNode, ...args: any[]): any;
        /** <p> */
        setVertexRect(rect: cc.Rect, ...args: any[]): any;
        /** Sets whether the sprite should be flipped horizontally or not. */
        setFlippedX(flippedX: boolean, ...args: any[]): any;
        /** Sets whether the sprite should be flipped vertically or not. */
        setFlippedY(flippedY: boolean, ...args: any[]): any;
        /** <p> */
        isFlippedX(...args: any[]): boolean;
        /** <p> */
        isFlippedY(...args: any[]): boolean;
        /** Sets whether opacity modify color or not. */
        setOpacityModifyRGB(modify: boolean, ...args: any[]): any;
        /** Returns whether opacity modify color or not. */
        isOpacityModifyRGB(...args: any[]): boolean;
        /** Changes the display frame with animation name and index.<br/> */
        setDisplayFrameWithAnimationName(animationName: string, frameIndex?: number, ...args: any[]): any;
        /** Returns the batch node object if this sprite is rendered by cc.SpriteBatchNode */
        getBatchNode(...args: any[]): cc.SpriteBatchNode | null;
        /** Returns the texture of the sprite node */
        getTexture(...args: any[]): cc.Texture2D;
        /** Returns the quad (tex coords, vertex coords and color) information. */
        getQuad(...args: any[]): cc.V3F_C4B_T2F_Quad | null;
        /** conforms to cc.TextureProtocol protocol */
        setBlendFunc(src: number | cc.BlendFunc, dst?: number, ...args: any[]): any;
        /** Initializes an empty sprite with nothing init.<br/> */
        init(...args: any[]): any;
        /** <p> */
        initWithFile(filename: string, rect?: cc.Rect, ...args: any[]): boolean;
        /** Initializes a sprite with a texture and a rect in points, optionally rotated.  <br/> */
        initWithTexture(texture: cc.Texture2D | HTMLImageElement | HTMLCanvasElement, rect?: cc.Rect, rotated?: boolean, counterclockwise?: boolean, ...args: any[]): boolean;
        /** Updates the texture rect of the CCSprite in points. */
        setTextureRect(rect: cc.Rect, rotated?: boolean, untrimmedSize?: cc.Size, needConvert?: boolean, ...args: any[]): any;
        /** Add child to sprite (override cc.Node) */
        addChild(child?: any, localZOrder?: any, tag?: any, ...args: any[]): any;
        /** Sets a new sprite frame to the sprite. */
        setSpriteFrame(newFrame: cc.SpriteFrame | string, ...args: any[]): any;
        /** Sets a new display frame to the sprite. */
        setDisplayFrame(newFrame: cc.SpriteFrame | string, ...args: any[]): any;
        /** Returns whether or not a cc.SpriteFrame is being displayed */
        isFrameDisplayed(frame: cc.SpriteFrame, ...args: any[]): boolean;
        /** Returns the current displayed frame.
         * @deprecated since 3.4, please use getSpriteFrame instead */
        displayFrame(...args: any[]): cc.SpriteFrame;
        /** Returns the current displayed frame. */
        getSpriteFrame(...args: any[]): cc.SpriteFrame;
        /** Sets the batch node to sprite */
        setBatchNode(spriteBatchNode: cc.SpriteBatchNode | null, ...args: any[]): any;
        /** Sets the texture of sprite */
        setTexture(texture: cc.Texture2D | string, ...args: any[]): any;
        ctor(...args: any[]): any;
    }
    namespace Sprite {
        /** Create a sprite with image path or frame name or texture or spriteFrame.
         * @deprecated since v3.0, please use new construction instead */
        function create(fileName: string | cc.SpriteFrame | HTMLImageElement | cc.Texture2D, rect?: cc.Rect, rotated?: boolean, ...args: any[]): cc.Sprite;
        /** @deprecated since v3.0, please use new construction instead */
        function createWithTexture(...args: any[]): any;
        /** @deprecated since v3.0, please use new construction instead */
        function createWithSpriteFrameName(...args: any[]): any;
        /** @deprecated since v3.0, please use new construction instead */
        function createWithSpriteFrame(...args: any[]): any;
        /** cc.Sprite invalid index on the cc.SpriteBatchNode */
        const INDEX_NOT_INITIALIZED: number;
    }
}
