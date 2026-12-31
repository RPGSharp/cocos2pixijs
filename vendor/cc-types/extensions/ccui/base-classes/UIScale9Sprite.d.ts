// Type declarations for src/extensions/ccui/base-classes/UIScale9Sprite.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccui {
    /** <p> */
    class Scale9Sprite {
        constructor(...args: any[]);
    }
    interface Scale9Sprite extends cc.Node {
        /** The preferred size of the 9-slice sprite */
        preferredSize: cc.Size;
        /** The cap insets of the 9-slice sprite */
        capInsets: cc.Rect;
        /** The left inset of the 9-slice sprite */
        insetLeft: number;
        /** The top inset of the 9-slice sprite */
        insetTop: number;
        /** The right inset of the 9-slice sprite */
        insetRight: number;
        /** The bottom inset of the 9-slice sprite */
        insetBottom: number;
        /** Constructor function. */
        ctor(...args: any[]): any;
        /** Initializes a 9-slice sprite with an sprite frame */
        initWithSpriteFrame(spriteFrame: any, capInsets?: any, ...args: any[]): any;
        /** Change the texture file of 9 slice sprite */
        setTexture(texture: any, rect?: any, ...args: any[]): any;
        /** Change the sprite frame of 9 slice sprite */
        setSpriteFrame(spriteFrame: any, ...args: any[]): any;
        /** Sets the source blending function. */
        setBlendFunc(blendFunc: any, dst?: any, ...args: any[]): any;
        /** Returns the blending function that is currently being used. */
        getBlendFunc(...args: any[]): any;
        /** Change the state of 9-slice sprite. */
        setState(state: any, ...args: any[]): any;
        /** Query the current bright state. */
        getState(...args: any[]): any;
        /** change the rendering type, could be simple or slice */
        setRenderingType(type: any, ...args: any[]): any;
        /** get the rendering type, could be simple or slice */
        getRenderingType(...args: any[]): any;
        /** change the left border of 9 slice sprite, it should be specified before trimmed. */
        setInsetLeft(insetLeft: any, ...args: any[]): any;
        /** get the left border of 9 slice sprite, the result is specified before trimmed. */
        getInsetLeft(...args: any[]): any;
        /** change the top border of 9 slice sprite, it should be specified before trimmed. */
        setInsetTop(insetTop: any, ...args: any[]): any;
        /** get the top border of 9 slice sprite, the result is specified before trimmed. */
        getInsetTop(...args: any[]): any;
        /** change the right border of 9 slice sprite, it should be specified before trimmed. */
        setInsetRight(insetRight: any, ...args: any[]): any;
        /** get the right border of 9 slice sprite, the result is specified before trimmed. */
        getInsetRight(...args: any[]): any;
        /** change the bottom border of 9 slice sprite, it should be specified before trimmed. */
        setInsetBottom(insetBottom: any, ...args: any[]): any;
        /** get the bottom border of 9 slice sprite, the result is specified before trimmed. */
        getInsetBottom(...args: any[]): any;
        /** Initializes a ccui.Scale9Sprite. */
        init(...args: any[]): any;
        /** Add a texture loaded event listener.
         * @deprecated since 3.1, please use addEventListener instead */
        addLoadedEventListener(callback: Function, target?: any, ...args: any[]): any;
        /** Original sprite's size. */
        getOriginalSize(...args: any[]): cc.Size;
        /** Initializes a 9-slice sprite with a SpriteBatchNode. */
        initWithBatchNode(batchNode: cc.SpriteBatchNode, rect?: cc.Rect, rotated?: boolean, capInsets?: cc.Rect, ...args: any[]): boolean;
        /** Sets whether the widget should be flipped horizontally or not. */
        setFlippedX(flippedX: boolean, ...args: any[]): any;
        /** Returns the flag which indicates whether the widget is flipped horizontally or not. */
        isFlippedX(...args: any[]): boolean;
        /** Sets whether the widget should be flipped vertically or not. */
        setFlippedY(flippedY: boolean, ...args: any[]): any;
        /** Returns the flag which indicates whether the widget is flipped vertically or not. */
        isFlippedY(...args: any[]): boolean;
        /** Enables or disables 9-slice rendering. */
        setScale9Enabled(enabled: boolean, ...args: any[]): any;
        /** Creates and returns a new sprite object with the specified cap insets. */
        resizableSpriteWithCapInsets(capInsets: cc.Rect, ...args: any[]): ccui.Scale9Sprite;
        /** Updates the 9-slice sprite with an existing sprite. */
        updateWithSprite(sprite: cc.Sprite, spriteRect?: cc.Rect, spriteFrameRotated?: boolean, offset?: cc.Point, originalSize?: cc.Size, capInsets?: cc.Rect, ...args: any[]): boolean;
        textureLoaded(...args: any[]): any;
        getCapInsets(...args: any[]): any;
        setCapInsets(capInsets: any, ...args: any[]): any;
        initWithFile(file: any, rect?: any, capInsets?: any, ...args: any[]): any;
        updateWithBatchNode(batchNode: any, originalRect?: any, rotated?: any, capInsets?: any, ...args: any[]): any;
        initWithSpriteFrameName(spriteFrameName: any, capInsets?: any, ...args: any[]): any;
        loaded(...args: any[]): any;
        setOpacityModifyRGB(value?: any, ...args: any[]): any;
        isOpacityModifyRGB(...args: any[]): any;
        setPreferredSize(preferredSize: any, ...args: any[]): any;
        getPreferredSize(...args: any[]): any;
        setContentSize(width?: any, height?: any, ...args: any[]): any;
        getContentSize(...args: any[]): any;
    }
    namespace Scale9Sprite {
        /** Creates a 9-slice sprite with a texture file, a delimitation zone and
         * @deprecated since v3.0, please use new ccui.Scale9Sprite(file, rect, capInsets) instead. */
        function create(file: string | cc.SpriteFrame, rect?: cc.Rect, capInsets?: cc.Rect, ...args: any[]): ccui.Scale9Sprite;
        /** create a ccui.Scale9Sprite with Sprite frame.
         * @deprecated since v3.0, please use "new ccui.Scale9Sprite(spriteFrame, capInsets)" instead. */
        function createWithSpriteFrame(spriteFrame: cc.SpriteFrame, capInsets?: cc.Rect, ...args: any[]): ccui.Scale9Sprite;
        /** create a ccui.Scale9Sprite with a Sprite frame name
         * @deprecated since v3.0, please use "new ccui.Scale9Sprite(spriteFrameName, capInsets)" instead. */
        function createWithSpriteFrameName(spriteFrameName: any, capInsets?: cc.Rect, ...args: any[]): any;
        const POSITIONS_CENTRE: any;
        const POSITIONS_TOP: any;
        const POSITIONS_LEFT: any;
        const POSITIONS_RIGHT: any;
        const POSITIONS_BOTTOM: any;
        const POSITIONS_TOPRIGHT: any;
        const POSITIONS_TOPLEFT: any;
        const POSITIONS_BOTTOMRIGHT: any;
        const state: any;
    }
}
