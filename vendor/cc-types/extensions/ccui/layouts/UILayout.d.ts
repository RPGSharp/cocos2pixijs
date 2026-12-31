// Type declarations for src/extensions/ccui/layouts/UILayout.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccui {
    /** ccui.Layout is the base class of  ccui.PageView and ccui.ScrollView, it does layout by layout manager */
    class Layout {
        constructor(...args: any[]);
    }
    interface Layout extends ccui.Widget {
        /** Indicate whether clipping is enabled */
        clippingEnabled: boolean;
        clippingType: any;
        layoutType: any;
        /** Allocates and initializes an UILayout. */
        ctor(...args: any[]): any;
        /** Calls its parent's onEnter, and calls its clippingStencil's onEnter if clippingStencil isn't null. */
        onEnter(...args: any[]): any;
        /** Calls its parent's onExit, and calls its clippingStencil's onExit if clippingStencil isn't null. */
        onExit(...args: any[]): any;
        /** <p> */
        visit(parent?: cc.Node, ...args: any[]): any;
        /** If a layout is loop focused which means that the focus movement will be inside the layout */
        setLoopFocus(loop: boolean, ...args: any[]): any;
        /** Gets whether enable focus loop */
        isLoopFocus(...args: any[]): any;
        /** Specifies whether the layout pass its focus to its child */
        setPassFocusToChild(pass: any, ...args: any[]): any;
        /** Returns whether the layout will pass the focus to its children or not. The default value is true */
        isPassFocusToChild(...args: any[]): any;
        /** When a widget is in a layout, you could call this method to get the next focused widget within a specified direction. */
        findNextFocusedWidget(direction?: any, current?: any, ...args: any[]): any;
        /** To specify a user-defined functor to decide which child widget of the layout should get focused */
        onPassFocusToChild(direction: number, current?: ccui.Widget, ...args: any[]): any;
        /** Adds a widget to the container. */
        addChild(widget: ccui.Widget, zOrder?: number, tag?: any, ...args: any[]): any;
        /** Removes child widget from ccui.Layout, and sets the layout dirty flag to true. */
        removeChild(widget: ccui.Widget, cleanup?: boolean, ...args: any[]): any;
        /** Removes all children from the container with a cleanup, and sets the layout dirty flag to true. */
        removeAllChildren(cleanup: boolean, ...args: any[]): any;
        /** Removes all children from the container, do a cleanup to all running actions depending on the cleanup parameter, */
        removeAllChildrenWithCleanup(cleanup: boolean, ...args: any[]): any;
        /** Gets if layout is clipping enabled. */
        isClippingEnabled(...args: any[]): boolean;
        /** Changes if layout can clip it's content and locChild. */
        setClippingEnabled(able: boolean, ...args: any[]): any;
        /** Sets clipping type to ccui.Layout */
        setClippingType(type: any, ...args: any[]): any;
        /** Gets clipping type of ccui.Layout */
        getClippingType(...args: any[]): any;
        /** Sets background image use scale9 renderer. */
        setBackGroundImageScale9Enabled(able: boolean, ...args: any[]): any;
        /** Get whether background image is use scale9 renderer. */
        isBackGroundImageScale9Enabled(...args: any[]): boolean;
        /** Sets a background image for layout */
        setBackGroundImage(fileName: string, texType?: any, ...args: any[]): any;
        /** Sets a background image CapInsets for layout, if the background image is a scale9 render. */
        setBackGroundImageCapInsets(capInsets: cc.Rect, ...args: any[]): any;
        /** Gets background image capinsets of ccui.Layout. */
        getBackGroundImageCapInsets(...args: any[]): cc.Rect;
        /** Remove the background image of ccui.Layout. */
        removeBackGroundImage(...args: any[]): any;
        /** Sets Color Type for ccui.Layout. */
        setBackGroundColorType(type: any, ...args: any[]): any;
        /** Get background color type of ccui.Layout. */
        getBackGroundColorType(...args: any[]): any;
        /** Sets background color for layout, if color type is Layout.COLOR_SOLID */
        setBackGroundColor(color: cc.Color, endColor?: cc.Color, ...args: any[]): any;
        /** Gets background color of ccui.Layout, if color type is Layout.COLOR_SOLID. */
        getBackGroundColor(...args: any[]): cc.Color;
        /** Gets background start color of ccui.Layout */
        getBackGroundStartColor(...args: any[]): cc.Color;
        /** Gets background end color of ccui.Layout */
        getBackGroundEndColor(...args: any[]): cc.Color;
        /** Sets background opacity to ccui.Layout. */
        setBackGroundColorOpacity(opacity: any, ...args: any[]): any;
        /** Get background opacity value of ccui.Layout. */
        getBackGroundColorOpacity(...args: any[]): number;
        /** Sets background color vector for layout, if color type is Layout.COLOR_GRADIENT */
        setBackGroundColorVector(vector: cc.Point, ...args: any[]): any;
        /** Gets background color vector of ccui.Layout, if color type is Layout.COLOR_GRADIENT */
        getBackGroundColorVector(...args: any[]): cc.Point;
        /** Sets backGround image color */
        setBackGroundImageColor(color: cc.Color, ...args: any[]): any;
        /** Sets backGround image Opacity */
        setBackGroundImageOpacity(opacity: number, ...args: any[]): any;
        /** Gets backGround image color */
        getBackGroundImageColor(...args: any[]): cc.Color;
        /** Gets backGround image opacity */
        getBackGroundImageOpacity(...args: any[]): number;
        /** Gets background image texture size. */
        getBackGroundImageTextureSize(...args: any[]): cc.Size;
        /** Sets LayoutType to ccui.Layout, LayoutManager will do layout by layout type.. */
        setLayoutType(type: any, ...args: any[]): any;
        /** Gets LayoutType of ccui.Layout. */
        getLayoutType(...args: any[]): null;
        /** request to refresh widget layout, it will do layout at visit calls */
        requestDoLayout(...args: any[]): any;
        /** Returns the "class name" of widget. */
        getDescription(...args: any[]): any;
        /** force refresh widget layout */
        forceDoLayout(...args: any[]): any;
    }
    namespace Layout {
        /** allocates and initializes a UILayout.
         * @deprecated since v3.0, please use new ccui.Layout() instead. */
        function create(...args: any[]): ccui.Layout;
        /** The None of ccui.Layout's background color type */
        const BG_COLOR_NONE: any;
        /** The solid of ccui.Layout's background color type, it will use a LayerColor to draw the background. */
        const BG_COLOR_SOLID: any;
        /** The gradient of ccui.Layout's background color type, it will use a LayerGradient to draw the background. */
        const BG_COLOR_GRADIENT: any;
        /** The absolute of ccui.Layout's layout type. */
        const ABSOLUTE: any;
        /** The vertical of ccui.Layout's layout type. */
        const LINEAR_VERTICAL: any;
        /** The horizontal of ccui.Layout's layout type. */
        const LINEAR_HORIZONTAL: any;
        /** The relative of ccui.Layout's layout type. */
        const RELATIVE: any;
        /** The stencil of ccui.Layout's clipping type. */
        const CLIPPING_STENCIL: any;
        /** The scissor of ccui.Layout's clipping type. */
        const CLIPPING_SCISSOR: any;
        /** The zOrder value of ccui.Layout's image background. */
        const BACKGROUND_IMAGE_ZORDER: any;
        /** The zOrder value of ccui.Layout's color background. */
        const BACKGROUND_RENDERER_ZORDER: any;
    }
}
