// Type declarations for src/extensions/ccui/uiwidgets/UILoadingBar.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccui {
    /** The LoadingBar control of Cocos UI. */
    class LoadingBar {
        constructor(...args: any[]);
    }
    interface LoadingBar extends ccui.Widget {
        /** The progress direction of loadingbar */
        direction: any;
        /** The current progress of loadingbar */
        percent: number;
        /** allocates and initializes a UILoadingBar.                                                        <br/> */
        ctor(...args: any[]): any;
        /** Changes the progress direction of LoadingBar.                           <br/> */
        setDirection(dir: any, ...args: any[]): any;
        /** Returns the progress direction of LoadingBar.                               <br/> */
        getDirection(...args: any[]): any;
        /** Loads texture for LoadingBar. */
        loadTexture(texture: string, texType?: any, ...args: any[]): any;
        /** Sets if LoadingBar is using scale9 renderer. */
        setScale9Enabled(enabled: boolean, ...args: any[]): any;
        /** Returns LoadingBar is using scale9 renderer or not.. */
        isScale9Enabled(...args: any[]): boolean;
        /** Sets capinsets for LoadingBar, if LoadingBar is using scale9 renderer. */
        setCapInsets(capInsets: cc.Rect, ...args: any[]): any;
        /** Returns cap insets for loadingBar. */
        getCapInsets(...args: any[]): cc.Rect;
        /** The current progress of loadingBar */
        setPercent(percent: any, ...args: any[]): any;
        /** Sets the contentSize of ccui.LoadingBar */
        setContentSize(contentSize?: any, height?: any, ...args: any[]): any;
        /** Returns the progress direction of LoadingBar. */
        getPercent(...args: any[]): any;
        /** Ignore the LoadingBar's custom size,  if ignore is true that LoadingBar will ignore it's custom size, use renderer's content size, false otherwise. */
        ignoreContentAdaptWithSize(ignore: boolean, ...args: any[]): any;
        /** Returns the texture size of renderer. */
        getVirtualRendererSize(...args: any[]): any;
        /** Returns the renderer of ccui.LoadingBar */
        getVirtualRenderer(...args: any[]): any;
        /** Returns the "class name" of widget. */
        getDescription(...args: any[]): any;
    }
    namespace LoadingBar {
        /** Allocates and initializes a UILoadingBar.
         * @deprecated since v3.0, please use new ccui.LoadingBar() instead. */
        function create(textureName: any, percentage?: number, ...args: any[]): ccui.LoadingBar;
        /** The left direction of ccui.LoadingBar. */
        const TYPE_LEFT: any;
        /** The right direction of ccui.LoadingBar. */
        const TYPE_RIGHT: any;
        /** The zOrder value of ccui.LoadingBar's renderer. */
        const RENDERER_ZORDER: any;
    }
}
