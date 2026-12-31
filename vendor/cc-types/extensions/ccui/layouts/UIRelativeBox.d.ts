// Type declarations for src/extensions/ccui/layouts/UIRelativeBox.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccui {
    /** The Relative box for Cocos UI layout.  Its layout type is ccui.Layout.RELATIVE. */
    class RelativeBox {
        constructor(...args: any[]);
    }
    interface RelativeBox extends ccui.Layout {
        /** The constructor of ccui.RelativeBox */
        ctor(...args: any[]): any;
    }
    namespace RelativeBox {
        /** Creates a relative box
         * @deprecated since v3.0, please use new ccui.RelativeBox(size) instead. */
        function create(size: cc.Size, ...args: any[]): ccui.RelativeBox;
    }
}
