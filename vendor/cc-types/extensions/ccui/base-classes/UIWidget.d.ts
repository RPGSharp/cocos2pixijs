// Type declarations for src/extensions/ccui/base-classes/UIWidget.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccui {
    /** ************************************************************************* */
    class _FocusNavigationController {
        constructor(...args: any[]);
    }
    interface _FocusNavigationController {
        enableFocusNavigation(flag: any, ...args: any[]): any;
    }
    /** The base class for ccui controls and layout */
    class Widget {
        constructor(...args: any[]);
    }
    interface Widget {
        /** Position x in percentage of width */
        xPercent: number;
        /** Position y in percentage of height */
        yPercent: number;
        /** Width in percentage of parent width */
        widthPercent: number;
        /** Height in percentage of parent height */
        heightPercent: number;
        /** <@readonly> The direct parent when it's a widget also, otherwise equals null */
        widgetParent: ccui.Widget;
        /** Indicate whether the widget is enabled */
        enabled: boolean;
        /** Indicate whether the widget is focused */
        focused: boolean;
        /** The size type of the widget */
        sizeType: any;
        /** <@readonly> The type of the widget */
        widgetType: any;
        /** Indicate whether touch events are enabled */
        touchEnabled: boolean;
        /** Indicate whether the update function is scheduled */
        updateEnabled: boolean;
        /** Indicate whether the widget is bright */
        bright: boolean;
        /** The name of the widget */
        name: string;
        /** The action tag of the widget */
        actionTag: number;
        /** <p> */
        onFocusChanged: any;
        /** use this function to manually specify the next focused widget regards to each direction */
        onNextFocusedWidget: any;
        opacity: any;
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. */
        ctor(...args: any[]): any;
        /** initializes state of widget. please do not call this function by yourself, you should pass the parameters to constructor to initialize it . */
        init(...args: any[]): any;
        /** Calls updateSizeAndPosition and its parent's onEnter */
        onEnter(...args: any[]): any;
        /** Calls unscheduleUpdate and its parent's onExit */
        onExit(...args: any[]): any;
        /** The direct parent when it's a widget also, otherwise equals null */
        getWidgetParent(...args: any[]): ccui.Widget | null;
        /** Allow widget touch events to propagate to its parents. Set false will disable propagation */
        setPropagateTouchEvents(isPropagate: boolean, ...args: any[]): any;
        /** Return whether the widget is propagate touch events to its parents or not */
        isPropagateTouchEvents(...args: any[]): any;
        /** Specify widget to swallow touches or not */
        setSwallowTouches(swallow: boolean, ...args: any[]): any;
        /** Return whether the widget is swallowing touch or not */
        isSwallowTouches(...args: any[]): any;
        /** <p> */
        setEnabled(enabled: boolean, ...args: any[]): any;
        /** initializes renderer of widget. */
        _initRenderer(...args: any[]): any;
        /** Sets _customSize of ccui.Widget, if ignoreSize is true, the content size is its renderer's contentSize, otherwise the content size is parameter. */
        setContentSize(contentSize: cc.Size | number, height?: number, ...args: any[]): any;
        /** Changes the percent that is widget's percent size */
        setSizePercent(percent: cc.Point, ...args: any[]): any;
        /** updates its size by size type and its position by position type. */
        updateSizeAndPosition(parentSize?: cc.Size, ...args: any[]): any;
        /** TEXTURE_RES_TYPE */
        setSizeType(type: any, ...args: any[]): any;
        /** Gets the size type of widget. */
        getSizeType(...args: any[]): any;
        /** Ignore the widget size */
        ignoreContentAdaptWithSize(ignore: boolean, ...args: any[]): any;
        /** Gets whether ignore the content size (custom size) */
        isIgnoreContentAdaptWithSize(...args: any[]): any;
        /** Get custom size of ccui.Widget */
        getCustomSize(...args: any[]): cc.Size;
        /** Gets layout size of ccui.Widget. */
        getLayoutSize(...args: any[]): cc.Size;
        /** Returns size percent of ccui.Widget */
        getSizePercent(...args: any[]): cc.Point;
        /** Gets world position of ccui.Widget. */
        getWorldPosition(...args: any[]): cc.Point;
        /** Gets the Virtual Renderer of widget. */
        getVirtualRenderer(...args: any[]): ccui.Widget;
        /** Gets the content size of widget.  Content size is widget's texture size. */
        getVirtualRendererSize(...args: any[]): any;
        /** call back function called when size changed. */
        _onSizeChanged(...args: any[]): any;
        /** Sets whether the widget is touch enabled. The default value is false, a widget is default to touch disabled */
        setTouchEnabled(enable: boolean, ...args: any[]): any;
        /** Returns whether or not touch is enabled. */
        isTouchEnabled(...args: any[]): any;
        /** Determines if the widget is highlighted */
        isHighlighted(...args: any[]): any;
        /** Sets whether the widget is highlighted. The default value is false, a widget is default to not highlighted */
        setHighlighted(highlight: any, ...args: any[]): any;
        /** Determines if the widget is on focused */
        isFocused(...args: any[]): any;
        /** Sets whether the widget is on focused */
        setFocused(focus: any, ...args: any[]): any;
        /** returns whether the widget could accept focus. */
        isFocusEnabled(...args: any[]): any;
        /** sets whether the widget could accept focus. */
        setFocusEnabled(enable: boolean, ...args: any[]): any;
        /** <p> */
        findNextFocusedWidget(direction: any, current?: any, ...args: any[]): any;
        /** when a widget calls this method, it will get focus immediately. */
        requestFocus(...args: any[]): any;
        /** no matter what widget object you call this method on , it will return you the exact one focused widget */
        getCurrentFocusedWidget(...args: any[]): any;
        /** Sends the touch event to widget's parent, its subclass will override it, e.g. ccui.ScrollView, ccui.PageView */
        interceptTouchEvent(eventType: number, sender?: ccui.Widget, touch?: cc.Touch, ...args: any[]): any;
        /** This method is called when a focus change event happens */
        onFocusChange(widgetLostFocus: ccui.Widget, widgetGetFocus?: ccui.Widget, ...args: any[]): any;
        /** Dispatch a EventFocus through a EventDispatcher */
        dispatchFocusEvent(widgetLostFocus: ccui.Widget, widgetGetFocus?: ccui.Widget, ...args: any[]): any;
        /** Sets whether the widget is bright. The default value is true, a widget is default to bright */
        setBright(bright: boolean, ...args: any[]): any;
        /** To set the bright style of ccui.Widget. */
        setBrightStyle(style: number, ...args: any[]): any;
        /** A call back function when widget lost of focus. */
        didNotSelectSelf(...args: any[]): any;
        /** <p> */
        onTouchBegan(touch: cc.Touch, event?: cc.Event, ...args: any[]): any;
        /** <p> */
        onTouchMoved(touch: cc.Touch, event?: cc.Event, ...args: any[]): any;
        /** <p> */
        onTouchEnded(touch: any, event?: any, ...args: any[]): any;
        /** A call back function called when widget is selected, and on touch canceled. */
        onTouchCancelled(touchPoint: cc.Point, ...args: any[]): any;
        /** A call back function called when widget is selected, and on touch long clicked. */
        onTouchLongClicked(touchPoint: cc.Point, ...args: any[]): any;
        /** Sets the touch event target/selector of the ccui.Widget */
        addTouchEventListener(selector: Function, target?: any, ...args: any[]): any;
        /** Checks a point if is in widget's space */
        hitTest(pt: cc.Point, ...args: any[]): any;
        /** returns whether clipping parent widget contains point. */
        isClippingParentContainsPoint(pt: cc.Point, ...args: any[]): boolean;
        /** Calls the checkChildInfo of widget's parent, its subclass will override it. */
        checkChildInfo(handleState: any, sender?: ccui.Widget, touchPoint?: cc.Point, ...args: any[]): any;
        /** Changes the position (x,y) of the widget . */
        setPosition(pos: cc.Point | number, posY?: number, ...args: any[]): any;
        /** Changes the position (x,y) of the widget */
        setPositionPercent(percent: cc.Point, ...args: any[]): any;
        /** Gets the percent (x,y) of the widget */
        getPositionPercent(...args: any[]): cc.Point;
        /** Changes the position type of the widget */
        setPositionType(type: number, ...args: any[]): any;
        /** Gets the position type of the widget */
        getPositionType(...args: any[]): number;
        /** Sets whether the widget should be flipped horizontally or not. */
        setFlippedX(flipX: boolean, ...args: any[]): any;
        /** <p> */
        isFlippedX(...args: any[]): boolean;
        /** Sets whether the widget should be flipped vertically or not. */
        setFlippedY(flipY: boolean, ...args: any[]): any;
        /** <p> */
        isFlippedY(...args: any[]): boolean;
        /** Determines if the widget is bright */
        isBright(...args: any[]): any;
        /** Determines if the widget is enabled */
        isEnabled(...args: any[]): any;
        /** Gets the left boundary position of this widget. */
        getLeftBoundary(...args: any[]): any;
        /** Gets the bottom boundary position of this widget. */
        getBottomBoundary(...args: any[]): any;
        /** Gets the right boundary position of this widget. */
        getRightBoundary(...args: any[]): any;
        /** Gets the top boundary position of this widget. */
        getTopBoundary(...args: any[]): any;
        /** Gets the position of touch began event. */
        getTouchBeganPosition(...args: any[]): cc.Point;
        /** Gets the position of touch moved event */
        getTouchMovePosition(...args: any[]): cc.Point;
        /** Gets the position of touch end event */
        getTouchEndPosition(...args: any[]): cc.Point;
        /** get widget type */
        getWidgetType(...args: any[]): any;
        /** Gets LayoutParameter of widget. */
        setLayoutParameter(parameter: ccui.LayoutParameter, ...args: any[]): any;
        /** Gets layout parameter */
        getLayoutParameter(type: any, ...args: any[]): ccui.LayoutParameter;
        /** Returns the "class name" of widget. */
        getDescription(...args: any[]): any;
        /** Clones a new widget. */
        clone(...args: any[]): ccui.Widget;
        /** Gets the left boundary position of this widget.
         * @deprecated since v3.0, please use getLeftBoundary instead. */
        getLeftInParent(...args: any[]): any;
        /** Gets the bottom boundary position of this widget.
         * @deprecated since v3.0, please use getBottomBoundary instead. */
        getBottomInParent(...args: any[]): any;
        /** Gets the right boundary position of this widget.
         * @deprecated since v3.0, please use getRightBoundary instead. */
        getRightInParent(...args: any[]): any;
        /** Gets the top boundary position of this widget.
         * @deprecated since v3.0, please use getTopBoundary instead. */
        getTopInParent(...args: any[]): any;
        /** Gets the touch end point of widget when widget is selected.
         * @deprecated since v3.0, please use getTouchEndPosition instead. */
        getTouchEndPos(...args: any[]): cc.Point;
        /** Gets the touch move point of widget when widget is selected.
         * @deprecated since v3.0, please use getTouchMovePosition instead. */
        getTouchMovePos(...args: any[]): cc.Point;
        /** Checks a point if in parent's area.
         * @deprecated since v3.0, please use isClippingParentContainsPoint instead. */
        clippingParentAreaContainPoint(pt: cc.Point, ...args: any[]): boolean;
        /** Gets the touch began point of widget when widget is selected.
         * @deprecated since v3.0, please use getTouchBeganPosition instead. */
        getTouchStartPos(...args: any[]): cc.Point;
        /** Changes the size that is widget's size
         * @deprecated since v3.0, please use setContentSize instead. */
        setSize(size: cc.Size, ...args: any[]): any;
        /** Returns size of widget
         * @deprecated since v3.0, please use getContentSize instead. */
        getSize(...args: any[]): cc.Size;
        /** Adds a node for widget (this function is deleted in -x)
         * @deprecated since v3.0, please use addChild instead. */
        addNode(node: cc.Node, zOrder?: number, tag?: number, ...args: any[]): any;
        /** Gets node by tag
         * @deprecated since v3.0, please use getChildByTag instead. */
        getNodeByTag(tag: number, ...args: any[]): cc.Node;
        /** Returns all children.
         * @deprecated since v3.0, please use getChildren instead. */
        getNodes(...args: any[]): any[];
        /** Removes a node from ccui.Widget
         * @deprecated since v3.0, please use removeChild instead. */
        removeNode(node: cc.Node, cleanup?: boolean, ...args: any[]): any;
        /** Removes node by tag
         * @deprecated since v3.0, please use removeChildByTag instead. */
        removeNodeByTag(tag: number, cleanup?: boolean, ...args: any[]): any;
        /** Removes all node
         * @deprecated since v3.0, please use removeAllChildren instead. */
        removeAllNodes(...args: any[]): any;
        isUnifySizeEnabled(...args: any[]): any;
        setUnifySizeEnabled(enable: boolean, ...args: any[]): any;
        /** Set a event handler to the widget in order to use cocostudio editor and framework */
        addCCSEventListener(callback: Function, ...args: any[]): any;
        /** Sets callback name to widget. */
        setCallbackName(callbackName: string, ...args: any[]): any;
        /** Gets callback name of widget */
        getCallbackName(...args: any[]): any;
        /** Sets callback type to widget */
        setCallbackType(callbackType: string, ...args: any[]): any;
        /** Gets callback type of widget */
        getCallbackType(...args: any[]): string | null;
        /** Whether enable layout component of a widget */
        setLayoutComponentEnabled(enable: boolean, ...args: any[]): any;
        /** Returns whether enable layout component of a widget */
        isLayoutComponentEnabled(...args: any[]): boolean;
        propagateTouchEvent(event: any, sender?: any, touch?: any, ...args: any[]): any;
        longClickEvent(...args: any[]): any;
        addClickEventListener(callback: any, ...args: any[]): any;
        setPositionX(x: any, ...args: any[]): any;
        setPositionY(y: any, ...args: any[]): any;
        setActionTag(tag: any, ...args: any[]): any;
        getActionTag(...args: any[]): any;
        setScaleX(scaleX: any, ...args: any[]): any;
        setScaleY(scaleY: any, ...args: any[]): any;
        setScale(scaleX: any, scaleY?: any, ...args: any[]): any;
        getScaleX(...args: any[]): any;
        getScaleY(...args: any[]): any;
        getScale(...args: any[]): any;
    }
    const __LAYOUT_COMPONENT_NAME: any;
    namespace Widget {
        /** allocates and initializes a UIWidget. */
        function create(...args: any[]): ccui.Widget;
        /** call this method with parameter true to enable the Android Dpad focus navigation feature */
        function enableDpadNavigation(enable: boolean, ...args: any[]): any;
        /** Gets the focused widget of current stage. */
        function getCurrentFocusedWidget(...args: any[]): null | ccui.Widget;
        /** None bright style of ccui.Widget. */
        const BRIGHT_STYLE_NONE: any;
        /** Normal bright style of ccui.Widget. */
        const BRIGHT_STYLE_NORMAL: any;
        /** Light bright style of ccui.Widget. */
        const BRIGHT_STYLE_HIGH_LIGHT: any;
        /** The type code of Widget for ccui controls. */
        const TYPE_WIDGET: any;
        /** The type code of Container for ccui controls. */
        const TYPE_CONTAINER: any;
        /** The left of Focus direction for ccui.Widget */
        const LEFT: any;
        /** The right of Focus direction for ccui.Widget */
        const RIGHT: any;
        /** The up of Focus direction for ccui.Widget */
        const UP: any;
        /** The down of Focus direction for ccui.Widget */
        const DOWN: any;
        /** The image file texture type of ccui.Widget loads. */
        const LOCAL_TEXTURE: any;
        /** The sprite frame texture type of ccui.Widget loads. */
        const PLIST_TEXTURE: any;
        /** The touch began type of ccui.Widget's touch event */
        const TOUCH_BEGAN: any;
        /** The touch moved type of ccui.Widget's touch event */
        const TOUCH_MOVED: any;
        /** The touch end type of ccui.Widget's touch event */
        const TOUCH_ENDED: any;
        /** The touch canceled type of ccui.Widget's touch event */
        const TOUCH_CANCELED: any;
        /** The absolute of ccui.Widget's size type. */
        const SIZE_ABSOLUTE: any;
        /** The percent of ccui.Widget's size type. */
        const SIZE_PERCENT: any;
        /** The absolute of ccui.Widget's position type. */
        const POSITION_ABSOLUTE: any;
        /** The percent of ccui.Widget's position type. */
        const POSITION_PERCENT: any;
        const _focusNavigationController: ccui._FocusNavigationController;
    }
}
