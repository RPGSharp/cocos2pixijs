// Type declarations for src/extensions/ccui/uiwidgets/UIRichText.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccui {
    /** ccui.RichElement is the base class of RichElementText, RichElementImage etc. It has type, tag, color and opacity attributes. */
    class RichElement {
        constructor(...args: any[]);
    }
    interface RichElement {
        /** Constructor of ccui.RichElement */
        ctor(...args: any[]): any;
    }
    /** The text element for RichText, it has text, fontName, fontSize attributes. */
    class RichElementText {
        constructor(...args: any[]);
    }
    interface RichElementText extends ccui.RichElement {
        /** @type cc.FontDefinition */
        _fontDefinition: any;
        /** Usage Example using FontDefinition: */
        ctor(...args: any[]): any;
    }
    /** The image element for RichText, it has filePath, textureRect, textureType attributes. */
    class RichElementImage {
        constructor(...args: any[]);
    }
    interface RichElementImage extends ccui.RichElement {
        /** Constructor of ccui.RichElementImage */
        ctor(...args: any[]): any;
    }
    /** The custom node element for RichText. */
    class RichElementCustomNode {
        constructor(...args: any[]);
    }
    interface RichElementCustomNode extends ccui.RichElement {
        /** Constructor of ccui.RichElementCustomNode */
        ctor(...args: any[]): any;
    }
    /** The rich text control of Cocos UI. It receives text, image, and custom node as its children to display. */
    class RichText {
        constructor(...args: any[]);
    }
    interface RichText extends ccui.Widget {
        /** create a rich text */
        ctor(...args: any[]): any;
        /** Insert a element */
        insertElement(element: ccui.RichElement, index?: number, ...args: any[]): any;
        /** Push a element */
        pushBackElement(element: ccui.RichElement, ...args: any[]): any;
        /** Remove element */
        removeElement(element: ccui.RichElement, ...args: any[]): any;
        /** Formats the richText's content. */
        formatText(...args: any[]): any;
        /** Formats richText's renderer. */
        formatRenderers(...args: any[]): any;
        /** Sets vertical space */
        setVerticalSpace(space: number, ...args: any[]): any;
        /** Sets anchor point */
        setAnchorPoint(pt: cc.Point, ...args: any[]): any;
        /** Returns the renderer container's content size. */
        getVirtualRendererSize(...args: any[]): any;
        /** Ignore the richText's custom size, If ignore is true that richText will ignore it's custom size, use renderer's content size, false otherwise. */
        ignoreContentAdaptWithSize(ignore: boolean, ...args: any[]): any;
        /** Gets the content size of ccui.RichText */
        getContentSize(...args: any[]): cc.Size;
        /** Returns the class name of ccui.RichText. */
        getDescription(...args: any[]): any;
        /** Allow child renderer to be affected by ccui.RichText's opacity */
        setCascadeOpacityEnabled(value: any, ...args: any[]): any;
        /** This allow the RichText layout to break line on space only like in Latin text format */
        setLineBreakOnSpace(value: any, ...args: any[]): any;
        /** Set the renderer horizontal flow alignment for the Control */
        setTextHorizontalAlignment(value: number, ...args: any[]): any;
        /** Set the renderer vertical flow alignment for the Control */
        setTextVerticalAlignment(value: number, ...args: any[]): any;
        setContentSize(contentSize?: any, height?: any, ...args: any[]): any;
    }
    namespace RichElementText {
        /** Create a richElementText
         * @deprecated since v3.0, please use new ccui.RichElementText() instead. */
        function create(tag: number, color?: cc.Color, opacity?: number, text?: string, fontName?: string, fontSize?: number, ...args: any[]): ccui.RichElementText;
    }
    namespace RichElementImage {
        /** Create a richElementImage
         * @deprecated since v3.0, please use new ccui.RichElementImage() instead. */
        function create(tag: number, color?: cc.Color, opacity?: number, filePath?: string, ...args: any[]): ccui.RichElementImage;
    }
    namespace RichElementCustomNode {
        /** Create a richElementCustomNode
         * @deprecated since v3.0, please use new ccui.RichElementCustomNode() instead. */
        function create(tag: number, color?: number, opacity?: number, customNode?: cc.Node, ...args: any[]): ccui.RichElementCustomNode;
    }
    namespace RichText {
        /** create a rich text
         * @deprecated since v3.0, please use new ccui.RichText() instead. */
        function create(...args: any[]): any;
    }
    namespace RichElement {
        /** The text type of rich element. */
        const TEXT: any;
        /** The image type of rich element. */
        const IMAGE: any;
        /** The custom type of rich element. */
        const CUSTOM: any;
    }
}
