// Type declarations for src/extensions/ccui/uiwidgets/UITextAtlas.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccui {
    /** The text atlas control of Cocos UI. */
    class TextAtlas {
        constructor(...args: any[]);
    }
    interface TextAtlas extends ccui.Widget {
        /** Content string of the label */
        "string": string;
        /** Allocates and initializes a UILabelAtlas.                  <br/> */
        ctor(...args: any[]): any;
        /** initializes the UILabelAtlas with a string, a char map file(the atlas), the width and height of each element and the starting char of the atlas */
        setProperty(stringValue: string, charMapFile?: string, itemWidth?: any, itemHeight?: any, startCharMap?: string, ...args: any[]): any;
        /** Sets string value for ui text atlas. */
        setString(value: string, ...args: any[]): any;
        /** Sets string value for text atlas.
         * @deprecated since v3.0, please use setString instead. */
        setStringValue(value: string, ...args: any[]): any;
        /** get string value for text atlas.
         * @deprecated since v3.0, please use getString instead. */
        getStringValue(...args: any[]): string;
        /** get string value for ui text atlas. */
        getString(...args: any[]): string;
        /** Returns the length of string. */
        getStringLength(...args: any[]): any;
        /** Returns the renderer's content size */
        getVirtualRendererSize(...args: any[]): any;
        /** Returns the renderer of ccui.TextAtlas. */
        getVirtualRenderer(...args: any[]): any;
        /** Returns the "class name" of ccui.TextAtlas. */
        getDescription(...args: any[]): any;
    }
    namespace TextAtlas {
        /** allocates and initializes a UILabelAtlas.
         * @deprecated since v3.0, please use new ccui.TextAtlas() instead. */
        function create(...args: any[]): ccui.TextAtlas;
        /** The zOrder value of ccui.TextAtlas's renderer. */
        const RENDERER_ZORDER: any;
    }
}
