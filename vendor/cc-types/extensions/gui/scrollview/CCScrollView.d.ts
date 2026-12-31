// Type declarations for src/extensions/gui/scrollview/CCScrollView.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** ScrollView support for cocos2d -x. */
    class ScrollView {
        constructor(...args: any[]);
    }
    interface ScrollView extends cc.Layer {
        /** <@readonly> The current container's minimum offset */
        minOffset: cc.Point;
        /** <@readonly> The current container's maximum offset */
        maxOffset: cc.Point;
        /** Indicate whether the scroll view is bounceable */
        bounceable: boolean;
        /** The size of the scroll view */
        viewSize: cc.Size;
        /** The inside container of the scroll view */
        container: cc.Layer;
        /** The direction allowed to scroll: cc.SCROLLVIEW_DIRECTION_BOTH by default, or cc.SCROLLVIEW_DIRECTION_NONE | cc.SCROLLVIEW_DIRECTION_HORIZONTAL | cc.SCROLLVIEW_DIRECTION_VERTICAL */
        direction: number;
        /** The inside container of the scroll view */
        delegate: cc.ScrollViewDelegate;
        /** Indicate whether the scroll view clips its children */
        clippingToBounds: boolean;
        ctor(...args: any[]): any;
        /** initialized whether success or fail */
        initWithViewSize(size: cc.Size, container?: cc.Node, ...args: any[]): boolean;
        /** Sets a new content offset. It ignores max/min offset. It just sets what's given. (just like UIKit's UIScrollView) */
        setContentOffset(offset: cc.Point, animated?: number, ...args: any[]): any;
        /** <p>Sets a new content offset. It ignores max/min offset. It just sets what's given. (just like UIKit's UIScrollView) <br/> */
        setContentOffsetInDuration(offset: cc.Point, dt?: number, ...args: any[]): any;
        /** Sets a new scale and does that for a predefined duration. */
        setZoomScale(scale: number, animated?: boolean, ...args: any[]): any;
        /** Sets a new scale for container in a given duration. */
        setZoomScaleInDuration(s: number, dt?: number, ...args: any[]): any;
        /** Returns the current container's minimum offset. You may want this while you animate scrolling by yourself */
        minContainerOffset(...args: any[]): cc.Point;
        /** Returns the current container's maximum offset. You may want this while you animate scrolling by yourself */
        maxContainerOffset(...args: any[]): cc.Point;
        /** Determines if a given node's bounding box is in visible bounds */
        isNodeVisible(node: cc.Node, ...args: any[]): boolean;
        /** Provided to make scroll view compatible with SWLayer's pause method */
        pause(sender?: any, ...args: any[]): any;
        /** Provided to make scroll view compatible with SWLayer's resume method */
        resume(sender?: any, ...args: any[]): any;
        /** <p> */
        getViewSize(...args: any[]): any;
        /** direction allowed to scroll. CCScrollViewDirectionBoth by default. */
        getDirection(...args: any[]): any;
        /** Determines whether it clips its children or not. */
        isClippingToBounds(...args: any[]): any;
        /** Init this object with a given size to clip its content. */
        _initWithViewSize(size: any, ...args: any[]): any;
        /** Relocates the container at the proper offset, in bounds of max/min offsets. */
        _relocateContainer(animated: any, ...args: any[]): any;
        /** implements auto-scrolling behavior. change SCROLL_DEACCEL_RATE as needed to choose    <br/> */
        _deaccelerateScrolling(dt: number, ...args: any[]): any;
        /** This method makes sure auto scrolling causes delegate to invoke its method */
        _performedAnimatedScroll(dt: any, ...args: any[]): any;
        /** Expire animated scroll delegate calls */
        _stoppedAnimatedScroll(node: any, ...args: any[]): any;
        /** Zoom handling */
        _handleZoom(...args: any[]): any;
        init(...args: any[]): any;
        visit(parent: any, ...args: any[]): any;
        getContentOffset(...args: any[]): any;
        getZoomScale(...args: any[]): any;
        isDragging(...args: any[]): any;
        isTouchMoved(...args: any[]): any;
        isBounceable(...args: any[]): any;
        setBounceable(bounceable: any, ...args: any[]): any;
        setViewSize(size: any, ...args: any[]): any;
        getContainer(...args: any[]): any;
        setContainer(container: any, ...args: any[]): any;
        setDirection(direction: any, ...args: any[]): any;
        getDelegate(...args: any[]): any;
        setDelegate(delegate: any, ...args: any[]): any;
        onTouchBegan(touch: any, event?: any, ...args: any[]): any;
        onTouchMoved(touch: any, event?: any, ...args: any[]): any;
        onTouchEnded(touch: any, event?: any, ...args: any[]): any;
        onTouchCancelled(touch: any, event?: any, ...args: any[]): any;
        setContentSize(size?: any, height?: any, ...args: any[]): any;
        getContentSize(...args: any[]): any;
        updateInset(...args: any[]): any;
        setClippingToBounds(clippingToBounds: any, ...args: any[]): any;
        addChild(child: any, zOrder?: any, tag?: any, ...args: any[]): any;
        isTouchEnabled(...args: any[]): any;
        setTouchEnabled(e: any, ...args: any[]): any;
    }
    class ScrollViewDelegate {
        constructor(...args: any[]);
    }
    interface ScrollViewDelegate extends cc.Class {
        scrollViewDidScroll(view: any, ...args: any[]): any;
        scrollViewDidZoom(view: any, ...args: any[]): any;
    }
    function convertDistanceFromPointToInch(...args: any[]): any;
    const SCROLLVIEW_DIRECTION_NONE: any;
    const SCROLLVIEW_DIRECTION_HORIZONTAL: any;
    const SCROLLVIEW_DIRECTION_VERTICAL: any;
    const SCROLLVIEW_DIRECTION_BOTH: any;
    namespace ScrollView {
        /** Returns an autoreleased scroll view object. */
        function create(size: cc.Size, container?: cc.Node, ...args: any[]): cc.ScrollView;
    }
}
