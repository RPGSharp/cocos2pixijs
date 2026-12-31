// Type declarations for src/extensions/ccui/layouts/UILayoutManager.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccui {
    /** ccui.linearVerticalLayoutManager is a singleton object which is the linear vertical layout manager for ccui.Layout. */
    class linearVerticalLayoutManager {
        constructor(...args: any[]);
    }
    interface linearVerticalLayoutManager {}
    /** ccui.linearHorizontalLayoutManager is a singleton object which is the linear horizontal layout manager for ccui.Layout */
    class linearHorizontalLayoutManager {
        constructor(...args: any[]);
    }
    interface linearHorizontalLayoutManager {}
    /** ccui.relativeLayoutManager is the singleton object which is the relative layout manager for ccui.Layout, it has a _doLayout function to do layout. */
    class relativeLayoutManager {
        constructor(...args: any[]);
    }
    interface relativeLayoutManager {}
    /** Gets the layout manager by ccui.Layout's layout type. */
    function getLayoutManager(type: number, ...args: any[]): ccui.linearVerticalLayoutManager | ccui.linearHorizontalLayoutManager | ccui.relativeLayoutManager | null;
}
