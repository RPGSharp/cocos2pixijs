// Type declarations for src/extensions/ccui/uiwidgets/scroll-widget/UIPageView.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccui {
    /** The PageView control of Cocos UI. */
    class PageView {
        constructor(...args: any[]);
    }
    interface PageView extends ccui.ListView {
        /** Allocates and initializes a UIPageView. */
        ctor(...args: any[]): any;
        /** Add a widget to a page of PageView.
         * @deprecated since v3.9, please use 'insertPage(Widget* page, int idx)' instead. */
        addWidgetToPage(widget: ccui.Widget, pageIdx?: any, forceCreate?: boolean, ...args: any[]): any;
        /** Insert a page into the end of PageView. */
        addPage(page: ccui.Widget, ...args: any[]): any;
        /** Insert a page into PageView at a given index. */
        insertPage(page: ccui.Widget, idx?: any, ...args: any[]): any;
        /** Removes a page from PageView. */
        removePage(page: ccui.Widget, ...args: any[]): any;
        /** Removes a page at index of PageView. */
        removePageAtIndex(index: any, ...args: any[]): any;
        /** Removes all pages from PageView */
        removeAllPages(...args: any[]): any;
        /** scroll PageView to index. */
        scrollToItem(idx?: any, ...args: any[]): any;
        /** scroll PageView to index. */
        scrollToPage(idx: any, ...args: any[]): any;
        /** Changes scroll direction of ccui.PageView. */
        setDirection(direction: any, ...args: any[]): any;
        /** Set custom scroll threshold to page view. If you don't specify the value, the pageView will scroll when half page view width reached.
         * @deprecated Since v3.9, this method has no effect. */
        setCustomScrollThreshold(threshold: any, ...args: any[]): any;
        /** Returns user defined scroll page threshold.
         * @deprecated Since v3.9, this method always returns 0. */
        getCustomScrollThreshold(...args: any[]): any;
        /** Set using user defined scroll page threshold or not. If you set it to false, then the default scroll threshold is pageView.width / 2.
         * @deprecated Since v3.9, this method has no effect. */
        setUsingCustomScrollThreshold(flag: any, ...args: any[]): any;
        /** Queries whether we are using user defined scroll page threshold or not
         * @deprecated Since v3.9, this method always returns false. */
        isUsingCustomScrollThreshold(...args: any[]): any;
        /** Adds event listener to ccui.PageView.
         * @deprecated since v3.0, please use addEventListener instead. */
        addEventListenerPageView(selector: Function, target?: any, ...args: any[]): any;
        /** Jump to a page with a given index without scrolling. */
        setCurrentPageIndex(index: any, ...args: any[]): any;
        /** Jump to a page with a given index without scrolling.
         * @deprecated since v3.9, this is deprecated. Use `setCurrentPageIndex()` instead. */
        setCurPageIndex(index: any, ...args: any[]): any;
        /** Returns current page index */
        getCurrentPageIndex(...args: any[]): any;
        /** Returns current page index
         * @deprecated since v3.9, this is deprecated. Use `getCurrentPageIndex()` instead. */
        getCurPageIndex(...args: any[]): any;
        /** Returns all pages of PageView */
        getPages(...args: any[]): any[];
        /** Returns a page from PageView by index */
        getPage(index: number, ...args: any[]): ccui.Layout;
        /** Returns the "class name" of ccui.PageView. */
        getDescription(...args: any[]): any;
        /** Toggle page indicator enabled. */
        setIndicatorEnabled(enabled: any, ...args: any[]): any;
        /** Query page indicator state. */
        getIndicatorEnabled(...args: any[]): any;
        /** Set the page indicator's position using anchor point. */
        setIndicatorPositionAsAnchorPoint(positionAsAnchorPoint: cc.Point, ...args: any[]): any;
        /** Get the page indicator's position as anchor point. */
        getIndicatorPositionAsAnchorPoint(...args: any[]): cc.Point;
        /** Set the page indicator's position in page view. */
        setIndicatorPosition(position: cc.Point, ...args: any[]): any;
        /** Get the page indicator's position. */
        getIndicatorPosition(...args: any[]): cc.Point;
        /** Set space between page indicator's index nodes. */
        setIndicatorSpaceBetweenIndexNodes(spaceBetweenIndexNodes: any, ...args: any[]): any;
        /** Get the space between page indicator's index nodes. */
        getIndicatorSpaceBetweenIndexNodes(...args: any[]): any;
        /** Set color of page indicator's selected index. */
        setIndicatorSelectedIndexColor(color: cc.Color, ...args: any[]): any;
        /** Get the color of page indicator's selected index. */
        getIndicatorSelectedIndexColor(...args: any[]): cc.Color;
        /** Set color of page indicator's index nodes. */
        setIndicatorIndexNodesColor(color: cc.Color, ...args: any[]): any;
        /** Get the color of page indicator's index nodes. */
        getIndicatorIndexNodesColor(...args: any[]): cc.Color;
        /** Set scale of page indicator's index nodes. */
        setIndicatorIndexNodesScale(indexNodesScale: number, ...args: any[]): any;
        /** Get the scale of page indicator's index nodes. */
        getIndicatorIndexNodesScale(...args: any[]): number;
        /** Sets texture of indicator index nodes */
        setIndicatorIndexNodesTexture(texName: string, texType?: any, ...args: any[]): any;
        addEventListener(selector?: any, ...args: any[]): any;
    }
    namespace PageView {
        /** allocates and initializes a UIPageView.
         * @deprecated since v3.0, please use new ccui.PageView() instead. */
        function create(...args: any[]): ccui.PageView;
        /** The turning flag of ccui.PageView's event. */
        const EVENT_TURNING: any;
        /** The left flag of ccui.PageView's touch direction. */
        const TOUCH_DIR_LEFT: any;
        /** The right flag of ccui.PageView's touch direction. */
        const TOUCH_DIR_RIGHT: any;
        /** The right flag of ccui.PageView's auto scroll direction. */
        const DIRECTION_LEFT: any;
        /** The right flag of ccui.PageView's auto scroll direction. */
        const DIRECTION_RIGHT: any;
    }
}
