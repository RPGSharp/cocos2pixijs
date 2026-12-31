// Type declarations for src/extensions/ccui/uiwidgets/scroll-widget/UIScrollViewBar.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccui {
    /** The ScrollViewBar control of Cocos UI <br/> */
    class ScrollViewBar {
        constructor(...args: any[]);
    }
    interface ScrollViewBar {
        /** Opacity of the scroll view bar */
        opacity: number;
        /** Auto hide is enabled in the scroll view bar */
        autoHideEnabled: boolean;
        /** Auto hide time of the scroll view bar */
        autoHideTime: number;
        /** Allocates and initializes a UIScrollViewBar. */
        ctor(...args: any[]): any;
        /** Initializes a ccui.ScrollViewBar. Please do not call this function by yourself, you should pass the parameters to constructor to initialize it. */
        init(...args: any[]): any;
        /** Set the scroll bar position from the left-bottom corner (horizontal) or right-top corner (vertical). */
        setPositionFromCorner(positionFromCorner: cc.Point, ...args: any[]): any;
        /** Get the scroll bar position from the left-bottom corner (horizontal) or right-top corner (vertical). */
        getPositionFromCorner(...args: any[]): cc.Point;
        /** Set the scroll bar's width */
        setWidth(width: any, ...args: any[]): any;
        /** Get the scroll bar's width */
        getWidth(...args: any[]): any;
        /** Set scroll bar auto hide state */
        setAutoHideEnabled(autoHideEnabled: any, ...args: any[]): any;
        /** Query scroll bar auto hide state */
        isAutoHideEnabled(...args: any[]): any;
        /** Set scroll bar opacity */
        setOpacity(opacity: any, ...args: any[]): any;
        /** Get scroll bar opacity */
        getOpacity(...args: any[]): any;
        /** This is called by parent ScrollView when a touch is began. Don't call this directly. */
        onTouchBegan(...args: any[]): any;
        /** This is called by parent ScrollView when a touch is ended. Don't call this directly. */
        onTouchEnded(...args: any[]): any;
        onScrolled(outOfBoundary: cc.Point, ...args: any[]): any;
        onEnter(...args: any[]): any;
        update(dt: any, ...args: any[]): any;
    }
    namespace ScrollViewBar {
        const DEFAULT_MARGIN: any;
        const DEFAULT_AUTO_HIDE_TIME: any;
        const DEFAULT_SCROLLBAR_OPACITY: any;
        const HALF_CIRCLE_IMAGE_KEY: any;
        const HALF_CIRCLE_IMAGE: any;
        const BODY_IMAGE_1_PIXEL_HEIGHT_KEY: any;
        const BODY_IMAGE_1_PIXEL_HEIGHT: any;
    }
}
