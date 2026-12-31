// Type declarations for src/extensions/ccui/uiwidgets/UISlider.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccui {
    /** The Slider control of Cocos UI. */
    class Slider {
        constructor(...args: any[]);
    }
    interface Slider extends ccui.Widget {
        /** The current progress of loadingbar */
        percent: number;
        /** allocates and initializes a UISlider. */
        ctor(...args: any[]): any;
        /** Loads texture for slider bar. */
        loadBarTexture(fileName: string, texType?: any, ...args: any[]): any;
        /** Loads dark state texture for slider progress bar. */
        loadProgressBarTexture(fileName: string, texType?: any, ...args: any[]): any;
        /** Sets if slider is using scale9 renderer. */
        setScale9Enabled(able: boolean, ...args: any[]): any;
        /** Returns slider is using scale9 renderer or not. */
        isScale9Enabled(...args: any[]): boolean;
        /** override "ignoreContentAdaptWithSize" method of widget. */
        ignoreContentAdaptWithSize(ignore: boolean, ...args: any[]): any;
        /** Sets capinsets for slider, if slider is using scale9 renderer. */
        setCapInsets(capInsets: cc.Rect, ...args: any[]): any;
        /** Sets capinsets for slider's renderer, if slider is using scale9 renderer. */
        setCapInsetsBarRenderer(capInsets: cc.Rect, ...args: any[]): any;
        /** Returns cap insets for slider. */
        getCapInsetsBarRenderer(...args: any[]): cc.Rect;
        /** Sets capinsets of ProgressBar for slider, if slider is using scale9 renderer. */
        setCapInsetProgressBarRenderer(capInsets: cc.Rect, ...args: any[]): any;
        /** Returns cap insets of ProgressBar for slider. */
        getCapInsetsProgressBarRenderer(...args: any[]): cc.Rect;
        /** Loads textures for slider ball. */
        loadSlidBallTextures(normal: string, pressed?: string, disabled?: string, texType?: any, ...args: any[]): any;
        /** Loads normal state texture for slider ball. */
        loadSlidBallTextureNormal(normal: string, texType?: any, ...args: any[]): any;
        /** Loads selected state texture for slider ball. */
        loadSlidBallTexturePressed(pressed: string, texType?: any, ...args: any[]): any;
        /** Load dark state texture for slider ball. */
        loadSlidBallTextureDisabled(disabled: string, texType?: any, ...args: any[]): any;
        /** Changes the progress direction of slider. */
        setPercent(percent: any, ...args: any[]): any;
        /** test the point whether location in loadingBar's bounding box. */
        hitTest(pt: cc.Point, ...args: any[]): any;
        /** Returns percent with ball's position. */
        _getPercentWithBallPos(px: cc.Point, ...args: any[]): any;
        /** add event listener
         * @deprecated since v3.0, please use addEventListener instead. */
        addEventListenerSlider(selector: Function, target?: any, ...args: any[]): any;
        /** Adds a callback */
        addEventListener(selector: Function, target?: any, ...args: any[]): any;
        /** Gets the progress direction of slider. */
        getPercent(...args: any[]): any;
        /** Returns the content size of bar renderer. */
        getVirtualRendererSize(...args: any[]): any;
        /** Returns the bar renderer. */
        getVirtualRenderer(...args: any[]): any;
        /** Returns the "class name" of ccui.LoadingBar. */
        getDescription(...args: any[]): any;
        onTouchBegan(touch?: any, event?: any, ...args: any[]): any;
        onTouchMoved(touch?: any, event?: any, ...args: any[]): any;
        onTouchEnded(touch: any, event?: any, ...args: any[]): any;
        onTouchCancelled(touch?: any, event?: any, ...args: any[]): any;
        setZoomScale(scale: any, ...args: any[]): any;
        getZoomScale(...args: any[]): any;
        getSlidBallNormalRenderer(...args: any[]): any;
        getSlidBallPressedRenderer(...args: any[]): any;
        getSlidBallDisabledRenderer(...args: any[]): any;
        getSlidBallRenderer(...args: any[]): any;
    }
    namespace Slider {
        /** allocates and initializes a UISlider.
         * @deprecated since v3.0, please use new ccui.Slider() instead. */
        function create(...args: any[]): ccui.Slider;
        /** The percent change event flag of ccui.Slider. */
        const EVENT_PERCENT_CHANGED: any;
        /** The zOrder value of ccui.Slider's base bar renderer. */
        const BASEBAR_RENDERER_ZORDER: any;
        /** The zOrder value of ccui.Slider's progress bar renderer. */
        const PROGRESSBAR_RENDERER_ZORDER: any;
        /** The zOrder value of ccui.Slider's ball renderer. */
        const BALL_RENDERER_ZORDER: any;
    }
}
