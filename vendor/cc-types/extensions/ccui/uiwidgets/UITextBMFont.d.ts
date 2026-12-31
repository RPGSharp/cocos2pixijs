// Type declarations for src/extensions/ccui/uiwidgets/UITextBMFont.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccui {
    /** The TextBMFont control of Cocos UI, it rendered by LabelBMFont. */
    class LabelBMFont {
        constructor(...args: any[]);
    }
    interface LabelBMFont extends ccui.Widget {
        /** Content string of the label */
        "string": string;
    }
    class TextBMFont {
        constructor(...args: any[]);
    }
    interface TextBMFont {
        "string": string;
        /** Allocates and initializes a TextBMFont.                <br/> */
        ctor(...args: any[]): any;
        /** Initializes a bitmap font atlas with an initial string and the FNT file */
        setFntFile(fileName: string, ...args: any[]): any;
        /** Sets string value for TextBMFont
         * @deprecated since v3.0, please use setString instead. */
        setText(value: string, ...args: any[]): any;
        /** Sets string value for TextBMFont */
        setString(value: string, ...args: any[]): any;
        /** Returns string value for TextBMFont. */
        getString(...args: any[]): string;
        /** Returns the length of TextBMFont's string. */
        getStringLength(...args: any[]): number;
        /** Returns TextBMFont's content size */
        getVirtualRendererSize(...args: any[]): cc.Size;
        /** Returns the renderer of TextBMFont */
        getVirtualRenderer(...args: any[]): cc.Node;
        /** Returns the "class name" of ccui.TextBMFont. */
        getDescription(...args: any[]): any;
    }
    namespace TextBMFont {
        /** allocates and initializes a UILabelBMFont.
         * @deprecated since v3.0, please use new ccui.TextBMFont() instead. */
        function create(...args: any[]): ccui.TextBMFont;
        /** The zOrder value of TextBMFont's renderer. */
        const RENDERER_ZORDER: any;
    }
}
