// Type declarations for src/extensions/ccui/layouts/UIVBox.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccui {
    /** The vertical box of Cocos UI. Its layout type is ccui.Layout.LINEAR_VERTICAL. */
    class VBox {
        constructor(...args: any[]);
    }
    interface VBox extends ccui.Layout {
        /** The constructor of ccui.VBox */
        ctor(...args: any[]): any;
        /** Initializes a VBox with size. */
        initWithSize(size: cc.Size, ...args: any[]): any;
    }
    namespace VBox {
        /** Creates a VBox */
        function create(size: cc.Size, ...args: any[]): ccui.VBox;
    }
}
