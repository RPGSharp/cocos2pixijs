// Type declarations for src/extensions/ccui/layouts/UIHBox.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccui {
    /** The horizontal box of Cocos UI. Its layout type is ccui.Layout.LINEAR_HORIZONTAL. */
    class HBox {
        constructor(...args: any[]);
    }
    interface HBox extends ccui.Layout {
        /** The constructor of ccui.HBox */
        ctor(...args: any[]): any;
    }
    namespace HBox {
        /** Creates a HBox object
         * @deprecated since v3.0, please use new ccui.HBox(size) instead. */
        function create(size: cc.Size, ...args: any[]): ccui.HBox;
    }
}
