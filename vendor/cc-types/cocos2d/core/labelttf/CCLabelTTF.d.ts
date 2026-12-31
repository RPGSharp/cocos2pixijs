// Type declarations for src/cocos2d/core/labelttf/CCLabelTTF.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** <p>cc.LabelTTF is a subclass of cc.TextureNode that knows how to render text labels with system font or a ttf font file<br/> */
    class LabelTTF {
        constructor(text: string, fontName?: string | cc.FontDefinition, fontSize?: number, dimensions?: cc.Size, hAlignment?: number, vAlignment?: number, ...args: any[]);
    }
    interface LabelTTF extends cc.Sprite {
        /** Content string of label */
        "string": string;
        /** Horizontal Alignment of label: cc.TEXT_ALIGNMENT_LEFT|cc.TEXT_ALIGNMENT_CENTER|cc.TEXT_ALIGNMENT_RIGHT */
        textAlign: number;
        /** Vertical Alignment of label: cc.VERTICAL_TEXT_ALIGNMENT_TOP|cc.VERTICAL_TEXT_ALIGNMENT_CENTER|cc.VERTICAL_TEXT_ALIGNMENT_BOTTOM */
        verticalAlign: number;
        /** Font size of label */
        fontSize: number;
        /** Font name of label */
        fontName: string;
        /** The label font with a style string: e.g. "18px Verdana" */
        font: string;
        /** Width of the bounding box of label, the real content width is limited by boundingWidth */
        boundingWidth: number;
        /** Height of the bounding box of label, the real content height is limited by boundingHeight */
        boundingHeight: number;
        /** The fill color */
        fillStyle: cc.Color;
        /** The stroke color */
        strokeStyle: cc.Color;
        /** The line width for stroke */
        lineWidth: number;
        /** The x axis offset of shadow */
        shadowOffsetX: number;
        /** The y axis offset of shadow */
        shadowOffsetY: number;
        /** The opacity of shadow */
        shadowOpacity: number;
        /** The blur size of shadow */
        shadowBlur: number;
        /** Initializes the cc.LabelTTF with a font name, alignment, dimension and font size, do not call it by yourself, */
        initWithString(label: string, fontName?: string, fontSize?: number, dimensions?: cc.Size, hAlignment?: number, vAlignment?: number, ...args: any[]): boolean;
        /** Returns the text of the label */
        getString(...args: any[]): string;
        /** Returns Horizontal Alignment of cc.LabelTTF */
        getHorizontalAlignment(...args: any[]): any;
        /** Returns Vertical Alignment of cc.LabelTTF */
        getVerticalAlignment(...args: any[]): any;
        /** Returns the dimensions of cc.LabelTTF, the dimension is the maximum size of the label, set it so that label will automatically change lines when necessary. */
        getDimensions(...args: any[]): cc.Size;
        /** Returns font size of cc.LabelTTF */
        getFontSize(...args: any[]): number;
        /** Returns font name of cc.LabelTTF */
        getFontName(...args: any[]): string;
        /** Initializes the CCLabelTTF with a font name, alignment, dimension and font size, do not call it by yourself, you should pass the correct arguments in constructor to initialize the label. */
        initWithStringAndTextDefinition(text: string, textDefinition?: cc.FontDefinition, ...args: any[]): boolean;
        /** Sets the text definition used by this label */
        setTextDefinition(theDefinition: cc.FontDefinition, ...args: any[]): any;
        /** Extract the text definition used by this label */
        getTextDefinition(...args: any[]): cc.FontDefinition;
        /** Enable or disable shadow for the label */
        enableShadow(a: cc.Color | number, b?: cc.Size | number, c?: number, d?: null | number, ...args: any[]): any;
        /** Disable shadow rendering */
        disableShadow(...args: any[]): any;
        /** Enable label stroke with stroke parameters */
        enableStroke(strokeColor: cc.Color, strokeSize?: number, ...args: any[]): any;
        /** Disable label stroke */
        disableStroke(...args: any[]): any;
        /** Sets the text fill color */
        setFontFillColor(fillColor: cc.Color, ...args: any[]): any;
        /** Returns the scale factor of the node. */
        getScale(...args: any[]): number;
        /** Sets the scale factor of the node. 1.0 is the default scale factor. This function can modify the X and Y scale at the same time. */
        setScale(scale: number, scaleY?: number, ...args: any[]): any;
        /** Returns the scale factor on X axis of this node */
        getScaleX(...args: any[]): number;
        /** <p> */
        setScaleX(newScaleX: number, ...args: any[]): any;
        /** Returns the scale factor on Y axis of this node */
        getScaleY(...args: any[]): number;
        /** <p> */
        setScaleY(newScaleY: number, ...args: any[]): any;
        /** Changes the text content of the label */
        setString(text: string, ...args: any[]): any;
        /** Sets Horizontal Alignment of cc.LabelTTF */
        setHorizontalAlignment(alignment: any, ...args: any[]): any;
        /** Sets Vertical Alignment of cc.LabelTTF */
        setVerticalAlignment(verticalAlignment: any, ...args: any[]): any;
        /** Set Dimensions of cc.LabelTTF, the dimension is the maximum size of the label, set it so that label will automatically change lines when necessary. */
        setDimensions(dim: cc.Size | number, height?: number, ...args: any[]): any;
        /** Sets font size of cc.LabelTTF */
        setFontSize(fontSize: number, ...args: any[]): any;
        /** Sets font name of cc.LabelTTF */
        setFontName(fontName: string, ...args: any[]): any;
        /** Returns the actual content size of the label, the content size is the real size that the label occupied while dimension is the outer bounding box of the label. */
        getContentSize(...args: any[]): cc.Size;
        /** set Target to draw on */
        setDrawMode(onCacheMode: any, ...args: any[]): any;
        ctor(...args: any[]): any;
        init(...args: any[]): any;
        description(...args: any[]): any;
        getLineHeight(...args: any[]): any;
        setLineHeight(lineHeight: any, ...args: any[]): any;
        setTextureRect(rect?: any, rotated?: any, untrimmedSize?: any, ...args: any[]): any;
    }
    namespace LabelTTF {
        /** creates a cc.LabelTTF from a font name, alignment, dimension and font size
         * @deprecated since v3.0, please use the new construction instead */
        function create(text: string, fontName?: string | cc.FontDefinition, fontSize?: number, dimensions?: cc.Size, hAlignment?: number, vAlignment?: number, ...args: any[]): any;
        /** @deprecated since v3.0, please use the new construction instead */
        function createWithFontDefinition(...args: any[]): any;
        function __getFontHeightByDiv(...args: any[]): any;
        const __fontHeightCache: any;
    }
}
