// Type declarations for src/extensions/ccui/uiwidgets/scroll-widget/UIScrollView.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccui {
    /** The ScrollView control of Cocos UI */
    class ScrollView {
        constructor(...args: any[]);
    }
    interface ScrollView extends ccui.Layout {
        /** Inner container width of the scroll view */
        innerWidth: number;
        /** Inner container height of the scroll view */
        innerHeight: number;
        /** Scroll direction of the scroll view */
        direction: any;
        /** Indicate whether bounce is enabled */
        bounceEnabled: boolean;
        /** Indicate whether inertiaScroll is enabled */
        inertiaScrollEnabled: boolean;
        /** Touch total time threshold */
        touchTotalTimeThreshold: number;
        /** Allocates and initializes a UIScrollView. */
        ctor(...args: any[]): any;
        /** Calls the parent class' onEnter and schedules update function. */
        onEnter(...args: any[]): any;
        /** When a widget is in a layout, you could call this method to get the next focused widget within a specified _direction.             <br/> */
        findNextFocusedWidget(direction?: any, current?: any, ...args: any[]): any;
        /** Changes inner container size of ScrollView.     <br/> */
        setInnerContainerSize(size: cc.Size, ...args: any[]): any;
        /** Set inner container position */
        setInnerContainerPosition(position: cc.Point, ...args: any[]): any;
        /** Get inner container position */
        getInnerContainerPosition(...args: any[]): any;
        /** Returns inner container size of ScrollView.     <br/> */
        getInnerContainerSize(...args: any[]): cc.Size;
        /** Add child to ccui.ScrollView. */
        addChild(widget?: any, zOrder?: any, tag?: any, ...args: any[]): any;
        /** Removes all children. */
        removeAllChildren(...args: any[]): any;
        /** Removes all children. */
        removeAllChildrenWithCleanup(cleanup: boolean, ...args: any[]): any;
        /** Removes widget child */
        removeChild(child: ccui.Widget, cleanup?: boolean, ...args: any[]): any;
        /** Returns inner container's children */
        getChildren(...args: any[]): any[];
        /** Gets the count of inner container's children */
        getChildrenCount(...args: any[]): number;
        /** Gets a child from the container given its tag */
        getChildByTag(tag: number, ...args: any[]): ccui.Widget;
        /** Gets a child from the container given its name */
        getChildByName(name: string, ...args: any[]): ccui.Widget;
        /** Set the touch total time threshold */
        setTouchTotalTimeThreshold(touchTotalTimeThreshold: number, ...args: any[]): any;
        /** Get the touch total time threshold */
        getTouchTotalTimeThreshold(...args: any[]): number;
        /** Immediately stops inner container scroll initiated by any of the "scrollTo*" member functions */
        stopAutoScroll(...args: any[]): any;
        /** Scroll inner container to bottom boundary of ScrollView. */
        scrollToBottom(time: number, attenuated?: boolean, ...args: any[]): any;
        /** Scroll inner container to top boundary of ScrollView. */
        scrollToTop(time: number, attenuated?: boolean, ...args: any[]): any;
        /** Scroll inner container to left boundary of ScrollView. */
        scrollToLeft(time: number, attenuated?: boolean, ...args: any[]): any;
        /** Scroll inner container to right boundary of ScrollView. */
        scrollToRight(time: number, attenuated?: boolean, ...args: any[]): any;
        /** Scroll inner container to top and left boundary of ScrollView. */
        scrollToTopLeft(time: number, attenuated?: boolean, ...args: any[]): any;
        /** Scroll inner container to top and right boundary of ScrollView. */
        scrollToTopRight(time: number, attenuated?: boolean, ...args: any[]): any;
        /** Scroll inner container to bottom and left boundary of ScrollView. */
        scrollToBottomLeft(time: number, attenuated?: boolean, ...args: any[]): any;
        /** Scroll inner container to bottom and right boundary of ScrollView. */
        scrollToBottomRight(time: number, attenuated?: boolean, ...args: any[]): any;
        /** Scroll inner container to vertical percent position of ScrollView. */
        scrollToPercentVertical(percent: number, time?: number, attenuated?: boolean, ...args: any[]): any;
        /** Scroll inner container to horizontal percent position of ScrollView. */
        scrollToPercentHorizontal(percent: number, time?: number, attenuated?: boolean, ...args: any[]): any;
        /** Scroll inner container to both _direction percent position of ScrollView. */
        scrollToPercentBothDirection(percent: cc.Point, time?: number, attenuated?: boolean, ...args: any[]): any;
        /** Move inner container to bottom boundary of ScrollView. */
        jumpToBottom(...args: any[]): any;
        /** Move inner container to top boundary of ScrollView. */
        jumpToTop(...args: any[]): any;
        /** Move inner container to left boundary of ScrollView. */
        jumpToLeft(...args: any[]): any;
        /** Move inner container to right boundary of ScrollView. */
        jumpToRight(...args: any[]): any;
        /** Move inner container to top and left boundary of ScrollView. */
        jumpToTopLeft(...args: any[]): any;
        /** Move inner container to top and right boundary of ScrollView. */
        jumpToTopRight(...args: any[]): any;
        /** Move inner container to bottom and left boundary of ScrollView. */
        jumpToBottomLeft(...args: any[]): any;
        /** Move inner container to bottom and right boundary of ScrollView. */
        jumpToBottomRight(...args: any[]): any;
        /** Move inner container to vertical percent position of ScrollView. */
        jumpToPercentVertical(percent: number, ...args: any[]): any;
        /** Move inner container to horizontal percent position of ScrollView. */
        jumpToPercentHorizontal(percent: number, ...args: any[]): any;
        /** Move inner container to both _direction percent position of ScrollView. */
        jumpToPercentBothDirection(percent: cc.Point, ...args: any[]): any;
        /** The touch began event callback handler of ccui.ScrollView. */
        onTouchBegan(touch: cc.Touch, event?: cc.Event, ...args: any[]): any;
        /** The touch moved event callback handler of ccui.ScrollView. */
        onTouchMoved(touch: cc.Touch, event?: cc.Event, ...args: any[]): any;
        /** The touch ended event callback handler of ccui.ScrollView. */
        onTouchEnded(touch?: any, event?: any, ...args: any[]): any;
        /** The touch canceled event callback of ccui.ScrollView. */
        onTouchCancelled(touch?: any, event?: any, ...args: any[]): any;
        /** The update callback handler. */
        update(dt: number, ...args: any[]): any;
        /** Intercept touch event, handle its child's touch event. */
        interceptTouchEvent(event?: any, sender?: any, touch?: any, ...args: any[]): any;
        /** Adds callback function called ScrollView event triggered
         * @deprecated since v3.0, please use addEventListener instead. */
        addEventListenerScrollView(selector: Function, target?: any, ...args: any[]): any;
        /** Adds callback function called ScrollView event triggered */
        addEventListener(selector: Function, ...args: any[]): any;
        /** Changes scroll _direction of ScrollView. */
        setDirection(dir: any, ...args: any[]): any;
        /** Returns scroll direction of ScrollView. */
        getDirection(...args: any[]): any;
        /** Sets bounce enabled */
        setBounceEnabled(enabled: boolean, ...args: any[]): any;
        /** Returns whether bounce is enabled */
        isBounceEnabled(...args: any[]): any;
        /** Sets inertiaScroll enabled */
        setInertiaScrollEnabled(enabled: any, ...args: any[]): any;
        /** Returns whether inertiaScroll is enabled */
        isInertiaScrollEnabled(...args: any[]): any;
        /** Toggle scroll bar enabled. */
        setScrollBarEnabled(enabled: any, ...args: any[]): any;
        /** Query scroll bar state. */
        isScrollBarEnabled(...args: any[]): any;
        /** Set the scroll bar positions from the left-bottom corner (horizontal) and right-top corner (vertical). */
        setScrollBarPositionFromCorner(positionFromCorner: cc.Point, ...args: any[]): any;
        /** Set the vertical scroll bar position from right-top corner. */
        setScrollBarPositionFromCornerForVertical(positionFromCorner: cc.Point, ...args: any[]): any;
        /** Get the vertical scroll bar's position from right-top corner. */
        getScrollBarPositionFromCornerForVertical(...args: any[]): cc.Point;
        /** Set the horizontal scroll bar position from left-bottom corner. */
        setScrollBarPositionFromCornerForHorizontal(positionFromCorner: cc.Point, ...args: any[]): any;
        /** Get the horizontal scroll bar's position from right-top corner. */
        getScrollBarPositionFromCornerForHorizontal(...args: any[]): cc.Point;
        /** Set the scroll bar's width */
        setScrollBarWidth(width: any, ...args: any[]): any;
        /** Get the scroll bar's width */
        getScrollBarWidth(...args: any[]): any;
        /** Set the scroll bar's color */
        setScrollBarColor(color: cc.Color, ...args: any[]): any;
        /** Get the scroll bar's color */
        getScrollBarColor(...args: any[]): cc.Color;
        /** Set the scroll bar's opacity */
        setScrollBarOpacity(opacity: any, ...args: any[]): any;
        /** Get the scroll bar's opacity */
        getScrollBarOpacity(...args: any[]): any;
        /** Set scroll bar auto hide state */
        setScrollBarAutoHideEnabled(autoHideEnabled: any, ...args: any[]): any;
        /** Query scroll bar auto hide state */
        isScrollBarAutoHideEnabled(...args: any[]): any;
        /** Set scroll bar auto hide time */
        setScrollBarAutoHideTime(autoHideTime: any, ...args: any[]): any;
        /** Get the scroll bar's auto hide time */
        getScrollBarAutoHideTime(...args: any[]): any;
        /** Gets inner container of ScrollView. Inner container is the container of ScrollView's children. */
        getInnerContainer(...args: any[]): ccui.Layout;
        /** Sets LayoutType of ccui.ScrollView. */
        setLayoutType(type: any, ...args: any[]): any;
        /** Returns the layout type of ccui.ScrollView. */
        getLayoutType(...args: any[]): any;
        /** Returns the "class name" of ccui.ScrollView. */
        getDescription(...args: any[]): any;
        /** Returns a node by tag
         * @deprecated since v3.0, please use getChildByTag instead. */
        getNodeByTag(tag: number, ...args: any[]): cc.Node;
        /** Returns all nodes of inner container
         * @deprecated since v3.0, please use getChildren instead. */
        getNodes(...args: any[]): any[];
        /** Removes a node from ccui.ScrollView.
         * @deprecated since v3.0, please use removeChild instead. */
        removeNode(node?: any, ...args: any[]): any;
        /** Removes a node by tag
         * @deprecated since v3.0, please use removeChildByTag instead. */
        removeNodeByTag(tag?: any, ...args: any[]): any;
        /** Remove all node from ccui.ScrollView.
         * @deprecated since v3.0, please use removeAllChildren instead. */
        removeAllNodes(...args: any[]): any;
        /** Add node for scrollView
         * @deprecated since v3.0, please use addChild instead. */
        addNode(node: cc.Node, zOrder?: number, tag?: number, ...args: any[]): any;
        onExit(...args: any[]): any;
        visit(parent?: any, ...args: any[]): any;
        updateChildren(...args: any[]): any;
    }
    namespace ScrollView {
        /** allocates and initializes a UIScrollView.
         * @deprecated since v3.0, please use new ccui.ScrollView() instead. */
        function create(...args: any[]): ccui.ScrollView;
        /** The none flag of ccui.ScrollView's direction. */
        const DIR_NONE: any;
        /** The vertical flag of ccui.ScrollView's direction. */
        const DIR_VERTICAL: any;
        /** The horizontal flag of ccui.ScrollView's direction. */
        const DIR_HORIZONTAL: any;
        /** The both flag of ccui.ScrollView's direction. */
        const DIR_BOTH: any;
        /** The flag scroll to top of ccui.ScrollView's event. */
        const EVENT_SCROLL_TO_TOP: any;
        /** The flag scroll to bottom of ccui.ScrollView's event. */
        const EVENT_SCROLL_TO_BOTTOM: any;
        /** The flag scroll to left of ccui.ScrollView's event. */
        const EVENT_SCROLL_TO_LEFT: any;
        /** The flag scroll to right of ccui.ScrollView's event. */
        const EVENT_SCROLL_TO_RIGHT: any;
        /** The scrolling flag of ccui.ScrollView's event. */
        const EVENT_SCROLLING: any;
        /** The flag bounce top of ccui.ScrollView's event. */
        const EVENT_BOUNCE_TOP: any;
        /** The flag bounce bottom of ccui.ScrollView's event. */
        const EVENT_BOUNCE_BOTTOM: any;
        /** The flag bounce left of ccui.ScrollView's event. */
        const EVENT_BOUNCE_LEFT: any;
        /** The flag bounce right of ccui.ScrollView's event. */
        const EVENT_BOUNCE_RIGHT: any;
        /** The flag container moved of ccui.ScrollView's event. */
        const EVENT_CONTAINER_MOVED: any;
        /** The flag autoscroll ended of ccui.ScrollView's event. */
        const EVENT_AUTOSCROLL_ENDED: any;
        const MOVEDIR_TOP: any;
        const MOVEDIR_BOTTOM: any;
        const MOVEDIR_LEFT: any;
        const MOVEDIR_RIGHT: any;
    }
}
