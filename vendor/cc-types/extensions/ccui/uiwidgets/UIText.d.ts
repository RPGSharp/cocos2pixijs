// Type declarations for src/extensions/ccui/uiwidgets/UIText.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccui {
    /** The text control of Cocos UI. */
    class Text {
        constructor(...args: any[]);
    }
    interface Text extends ccui.Widget {
        /** Width of the bounding area of label, the real content width is limited by boundingWidth */
        boundingWidth: number;
        /** Height of the bounding area of label, the real content height is limited by boundingHeight */
        boundingHeight: number;
        /** The content string of the label */
        "string": string;
        /** <@readonly> The content string length of the label */
        stringLength: number;
        /** The label font with a style string: e.g. "18px Verdana" */
        font: string;
        /** The label font name */
        fontName: string;
        /** The label font size */
        fontSize: number;
        /** Horizontal Alignment of label, cc.TEXT_ALIGNMENT_LEFT|cc.TEXT_ALIGNMENT_CENTER|cc.TEXT_ALIGNMENT_RIGHT */
        textAlign: number;
        /** Vertical Alignment of label: cc.VERTICAL_TEXT_ALIGNMENT_TOP|cc.VERTICAL_TEXT_ALIGNMENT_CENTER|cc.VERTICAL_TEXT_ALIGNMENT_BOTTOM */
        verticalAlign: number;
        /** Indicate whether the label will scale when touching */
        touchScaleEnabled: boolean;
        /** allocates and initializes a UILabel. */
        ctor(...args: any[]): any;
        /** Changes the  value of ccui.Text.
         * @deprecated since v3.0, please use setString() instead. */
        setText(text: string, ...args: any[]): any;
        /** Changes the  value of ccui.Text. */
        setString(text: string, ...args: any[]): any;
        /** Gets the string value of ccui.Text.
         * @deprecated since v3.0, please use getString instead. */
        getStringValue(...args: any[]): string;
        /** Gets the string value of ccui.Text. */
        getString(...args: any[]): string;
        /** Gets the string length of ccui.Text. */
        getStringLength(...args: any[]): number;
        /** Sets fontSize */
        setFontSize(size: number, ...args: any[]): any;
        /** Returns font Size of ccui.Text */
        getFontSize(...args: any[]): number;
        /** Sets font name */
        setFontName(name: any, ...args: any[]): string;
        /** Returns font name of ccui.Text. */
        getFontName(...args: any[]): any;
        /** Returns the type of ccui.Text. */
        getType(...args: any[]): null;
        /** Sets text Area Size */
        setTextAreaSize(size: cc.Size, ...args: any[]): any;
        /** Returns renderer's dimension. */
        getTextAreaSize(...args: any[]): cc.Size;
        /** Sets Horizontal Alignment of cc.LabelTTF */
        setTextHorizontalAlignment(alignment: any, ...args: any[]): any;
        /** Returns Horizontal Alignment of label */
        getTextHorizontalAlignment(...args: any[]): any;
        /** Sets Vertical Alignment of label */
        setTextVerticalAlignment(alignment: any, ...args: any[]): any;
        /** Gets text vertical alignment. */
        getTextVerticalAlignment(...args: any[]): any;
        /** Sets the touch scale enabled of label. */
        setTouchScaleChangeEnabled(enable: boolean, ...args: any[]): any;
        /** Gets the touch scale enabled of label. */
        isTouchScaleChangeEnabled(...args: any[]): boolean;
        /** Returns the renderer's content size. */
        getVirtualRendererSize(...args: any[]): any;
        /** Returns the renderer of ccui.Text. */
        getVirtualRenderer(...args: any[]): any;
        /** Returns the "class name" of ccui.Text. */
        getDescription(...args: any[]): any;
        /** Enables shadow style and sets color, offset and blur radius styles. */
        enableShadow(shadowColor: cc.Color, offset?: cc.Size, blurRadius?: number, ...args: any[]): any;
        /** Enables outline style and sets outline's color and size. */
        enableOutline(outlineColor: cc.Color, outlineSize?: cc.Size, ...args: any[]): any;
        /** Enables glow color */
        enableGlow(glowColor: any, ...args: any[]): any;
        /** Disables renderer's effect. */
        disableEffect(...args: any[]): any;
        getAutoRenderSize(...args: any[]): any;
        setColor(color: any, ...args: any[]): any;
        setTextColor(color: any, ...args: any[]): any;
        getTextColor(...args: any[]): any;
    }
    /** allocates and initializes a UILabel.
     * @deprecated since v3.0, please use new ccui.Text() instead. */
    const Label: any;
    namespace Text {
        /** The zOrder value of ccui.Text's renderer. */
        const RENDERER_ZORDER: any;
        const Type: any;
    }
}
