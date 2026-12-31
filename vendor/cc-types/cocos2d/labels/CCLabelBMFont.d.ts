// Type declarations for src/cocos2d/labels/CCLabelBMFont.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** <p>cc.LabelBMFont is a subclass of cc.SpriteBatchNode.</p> */
    class LabelBMFont {
        constructor(str: string, fntFile?: string, width?: number, alignment?: number, imageOffset?: cc.Point, ...args: any[]);
    }
    interface LabelBMFont extends cc.SpriteBatchNode {
        /** Content string of label */
        "string": string;
        /** Horizontal Alignment of label, cc.TEXT_ALIGNMENT_LEFT|cc.TEXT_ALIGNMENT_CENTER|cc.TEXT_ALIGNMENT_RIGHT */
        textAlign: number;
        /** Width of the bounding box of label, the real content width is limited by boundingWidth */
        boundingWidth: number;
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. <br /> */
        ctor(...args: any[]): any;
        /** return  texture is loaded */
        textureLoaded(...args: any[]): any;
        /** add texture loaded event listener. <br />
         * @deprecated since 3.1, please use addEventListener instead */
        addLoadedEventListener(callback: Function, target?: any, ...args: any[]): any;
        /** Conforms to cc.RGBAProtocol protocol. */
        isOpacityModifyRGB(...args: any[]): boolean;
        /** Set whether to support cc.RGBAProtocol protocol */
        setOpacityModifyRGB(opacityModifyRGB: boolean, ...args: any[]): any;
        /** Initialization of the node, please do not call this function by yourself, you should pass the parameters to constructor to initialize it . */
        init(...args: any[]): any;
        /** init a bitmap font atlas with an initial string and the FNT file */
        initWithString(str: string, fntFile?: string, width?: number, alignment?: number, imageOffset?: cc.Point, ...args: any[]): boolean;
        /** updates the font chars based on the string to render */
        createFontChars(...args: any[]): any;
        /** Update String. <br /> */
        updateString(fromUpdate: boolean, ...args: any[]): any;
        /** Gets the text of this label */
        getString(...args: any[]): string;
        /** Set the text */
        setString(newString: string, needUpdateLabel?: boolean | null, ...args: any[]): any;
        /** Set the text. <br />
         * @deprecated since v3.0 please use .setString */
        setCString(label: any, ...args: any[]): any;
        /** Update Label. <br /> */
        updateLabel(...args: any[]): any;
        /** Set text alignment. */
        setAlignment(alignment: number, ...args: any[]): any;
        /** Set the bounding width. <br /> */
        setBoundingWidth(width: number, ...args: any[]): any;
        /** Set the param to change English word warp according to whether the space. <br /> */
        setLineBreakWithoutSpace(breakWithoutSpace: boolean, ...args: any[]): any;
        /** Set scale. <br /> */
        setScale(scale: number, scaleY?: number, ...args: any[]): any;
        /** Set scale of x. <br /> */
        setScaleX(scaleX: number, ...args: any[]): any;
        /** Set scale of x. <br /> */
        setScaleY(scaleY: number, ...args: any[]): any;
        /** set fnt file path. <br /> */
        setFntFile(fntFile: string, ...args: any[]): any;
        /** Return the fnt file path. */
        getFntFile(...args: any[]): string;
        /** Set the AnchorPoint of the labelBMFont. <br /> */
        setAnchorPoint(point: cc.Point | number, y?: number, ...args: any[]): any;
        setTexture(texture?: any, ...args: any[]): any;
    }
    const FntFrameCache: any;
    namespace LabelBMFont {
        /** creates a bitmap font atlas with an initial string and the FNT file
         * @deprecated since v3.0 please use new cc.LabelBMFont */
        function create(str: string, fntFile?: string, width?: number, alignment?: number, imageOffset?: cc.Point, ...args: any[]): any;
    }
}
