// Type declarations for src/extensions/ccui/uiwidgets/scroll-widget/UIListView.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccui {
    /** The list view control of Cocos UI. */
    class ListView {
        constructor(...args: any[]);
    }
    interface ListView extends ccui.ScrollView {
        /** allocates and initializes a UIListView. */
        ctor(...args: any[]): any;
        /** Sets a item model for ListView. A model will be cloned for adding default item. */
        setItemModel(model: ccui.Widget, ...args: any[]): any;
        /** Push back a default item(create by a cloned model) into ListView. */
        pushBackDefaultItem(...args: any[]): any;
        /** Insert a default item(create by a cloned model) into ListView. */
        insertDefaultItem(index: number, ...args: any[]): any;
        /** Push back custom item into ListView. */
        pushBackCustomItem(item: ccui.Widget, ...args: any[]): any;
        /** add child to ListView */
        addChild(widget?: any, zOrder?: any, tag?: any, ...args: any[]): any;
        /** remove child from ListView */
        removeChild(widget?: any, cleanup?: any, ...args: any[]): any;
        /** Removes all children from ccui.ListView. */
        removeAllChildren(...args: any[]): any;
        /** Removes all children from ccui.ListView and do a cleanup all running actions depending on the cleanup parameter. */
        removeAllChildrenWithCleanup(cleanup: boolean, ...args: any[]): any;
        /** Push back custom item into ccui.ListView. */
        insertCustomItem(item: ccui.Widget, index?: number, ...args: any[]): any;
        /** Removes a item whose index is same as the parameter. */
        removeItem(index: number, ...args: any[]): any;
        /** Removes the last item of ccui.ListView. */
        removeLastItem(...args: any[]): any;
        /** Removes all items from ccui.ListView. */
        removeAllItems(...args: any[]): any;
        /** Returns a item whose index is same as the parameter. */
        getItem(index: number, ...args: any[]): ccui.Widget;
        /** Returns the item container. */
        getItems(...args: any[]): any[];
        /** Returns the index of item. */
        getIndex(item: ccui.Widget, ...args: any[]): number;
        /** Changes the gravity of ListView. */
        setGravity(gravity: any, ...args: any[]): any;
        /** Set magnetic type of ListView. */
        setMagneticType(magneticType: any, ...args: any[]): any;
        /** Get magnetic type of ListView. */
        getMagneticType(...args: any[]): any;
        /** Set magnetic allowed out of boundary. */
        setMagneticAllowedOutOfBoundary(magneticAllowedOutOfBoundary: any, ...args: any[]): any;
        /** Query whether the magnetic out of boundary is allowed. */
        getMagneticAllowedOutOfBoundary(...args: any[]): any;
        /** Changes the margin between each item. */
        setItemsMargin(margin: number, ...args: any[]): any;
        /** Returns the margin between each item. */
        getItemsMargin(...args: any[]): number;
        /** Changes scroll direction of ccui.ListView. */
        setDirection(dir: any, ...args: any[]): any;
        /** Query the closest item to a specific position in inner container. */
        getClosestItemToPosition(targetPosition: cc.Point, itemAnchorPoint?: cc.Point, ...args: any[]): ccui.Widget;
        /** Query the closest item to a specific position in current view.<br/> */
        getClosestItemToPositionInCurrentView(positionRatioInView: cc.Point, itemAnchorPoint?: cc.Point, ...args: any[]): ccui.Widget;
        /** Query the center item */
        getCenterItemInCurrentView(...args: any[]): ccui.Widget;
        /** Query the leftmost item in horizontal list */
        getLeftmostItemInCurrentView(...args: any[]): ccui.Widget;
        /** Query the rightmost item in horizontal list */
        getRightmostItemInCurrentView(...args: any[]): ccui.Widget;
        /** Query the topmost item in horizontal list */
        getTopmostItemInCurrentView(...args: any[]): ccui.Widget;
        /** Query the topmost item in horizontal list */
        getBottommostItemInCurrentView(...args: any[]): ccui.Widget;
        /** Jump to specific item */
        jumpToItem(itemIndex: any, positionRatioInView?: cc.Point, itemAnchorPoint?: cc.Point, ...args: any[]): any;
        /** Scroll to specific item */
        scrollToItem(itemIndex: any, positionRatioInView?: cc.Point, itemAnchorPoint?: cc.Point, timeInSec?: any, ...args: any[]): any;
        /** Requests refresh list view.
         * @deprecated Use method requestDoLayout() instead */
        requestRefreshView(...args: any[]): any;
        /** Refreshes list view.
         * @deprecated Use method forceDoLayout() instead */
        refreshView(...args: any[]): any;
        /** provides a public _doLayout function for Editor. it calls _doLayout. */
        doLayout(...args: any[]): any;
        /** Adds event listener to ccui.ListView.
         * @deprecated since v3.0, please use addEventListener instead. */
        addEventListenerListView(selector: Function, target?: any, ...args: any[]): any;
        /** Adds callback function called ListView event triggered */
        addEventListener(selector: Function, ...args: any[]): any;
        /** Intercept touch event, handle its child's touch event. */
        interceptTouchEvent(eventType?: any, sender?: any, touch?: any, ...args: any[]): any;
        /** Returns current selected index */
        getCurSelectedIndex(...args: any[]): any;
        /** Returns the "class name" of ccui.ListView. */
        getDescription(...args: any[]): any;
        jumpToBottom(...args: any[]): any;
        jumpToTop(...args: any[]): any;
        jumpToLeft(...args: any[]): any;
        jumpToRight(...args: any[]): any;
        jumpToTopLeft(...args: any[]): any;
        jumpToTopRight(...args: any[]): any;
        jumpToBottomLeft(...args: any[]): any;
        jumpToBottomRight(...args: any[]): any;
        jumpToPercentVertical(percent?: any, ...args: any[]): any;
        jumpToPercentHorizontal(percent?: any, ...args: any[]): any;
        jumpToPercentBothDirection(percent?: any, ...args: any[]): any;
        requestDoLayout(...args: any[]): any;
    }
    namespace ListView {
        /** allocates and initializes a UIListView.
         * @deprecated since v3.0, please use new ccui.ListView() instead. */
        function create(...args: any[]): any;
        /** The flag selected item of ccui.ListView's event. */
        const EVENT_SELECTED_ITEM: any;
        /** The flag selected item start of ccui.ListView's event. */
        const ON_SELECTED_ITEM_START: any;
        /** The flag selected item end of ccui.ListView's event. */
        const ON_SELECTED_ITEM_END: any;
        /** The left flag of ccui.ListView's gravity. */
        const GRAVITY_LEFT: any;
        /** The right flag of ccui.ListView's gravity. */
        const GRAVITY_RIGHT: any;
        /** The center horizontal flag of ccui.ListView's gravity. */
        const GRAVITY_CENTER_HORIZONTAL: any;
        /** The top flag of ccui.ListView's gravity. */
        const GRAVITY_TOP: any;
        /** The bottom flag of ccui.ListView's gravity. */
        const GRAVITY_BOTTOM: any;
        /** The center vertical flag of ccui.ListView's gravity. */
        const GRAVITY_CENTER_VERTICAL: any;
        /** The flag of ccui.ListView's magnetic none type. */
        const MAGNETIC_NONE: any;
        /** The flag of ccui.ListView's magnetic center type.<br/> */
        const MAGNETIC_CENTER: any;
        /** The flag of ccui.ListView's magnetic both end type.<br/> */
        const MAGNETIC_BOTH_END: any;
        /** The flag of ccui.ListView's magnetic left type. */
        const MAGNETIC_LEFT: any;
        /** The flag of ccui.ListView's magnetic right type. */
        const MAGNETIC_RIGHT: any;
        /** The flag of ccui.ListView's magnetic top type. */
        const MAGNETIC_TOP: any;
        /** The flag of ccui.ListView's magnetic bottom type. */
        const MAGNETIC_BOTTOM: any;
    }
}
