// Type declarations for src/extensions/ccui/uiwidgets/UIButton.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccui {
    /** The button controls of Cocos UI. */
    class Button {
        constructor(...args: any[]);
    }
    interface Button extends ccui.Widget {
        /** The content string of the button title */
        titleText: string;
        /** The content string font of the button title */
        titleFont: string;
        /** The content string font size of the button title */
        titleFontSize: number;
        /** The content string font name of the button title */
        titleFontName: string;
        /** The content string font color of the button title */
        titleColor: cc.Color;
        /** Indicate whether button has zoom effect when clicked */
        pressedActionEnabled: boolean;
        titleFontColor: cc.Color;
        /** Allocates and initializes a UIButton. */
        ctor(...args: any[]): any;
        /** Sets if button is using scale9 renderer. */
        setScale9Enabled(able: boolean, ...args: any[]): any;
        /** Returns button is using scale9 renderer or not. */
        isScale9Enabled(...args: any[]): boolean;
        /** Sets whether ignore the widget size */
        ignoreContentAdaptWithSize(ignore: boolean, ...args: any[]): any;
        /** Returns the renderer size. */
        getVirtualRendererSize(...args: any[]): any;
        /** Load textures for button. */
        loadTextures(normal: string, selected?: string, disabled?: string, texType?: any, ...args: any[]): any;
        /** Load normal state texture for button. */
        loadTextureNormal(normal: string, texType?: any, ...args: any[]): any;
        /** Load selected state texture for button. */
        loadTexturePressed(selected: string, texType?: any, ...args: any[]): any;
        /** Load dark state texture for button. */
        loadTextureDisabled(disabled: string, texType?: any, ...args: any[]): any;
        /** Sets capinsets for button, if button is using scale9 renderer. */
        setCapInsets(capInsets: cc.Rect, ...args: any[]): any;
        /** Sets capinsets for button, if button is using scale9 renderer. */
        setCapInsetsNormalRenderer(capInsets: cc.Rect, ...args: any[]): any;
        /** Returns normal renderer cap insets. */
        getCapInsetsNormalRenderer(...args: any[]): cc.Rect;
        /** Sets capinsets for button, if button is using scale9 renderer. */
        setCapInsetsPressedRenderer(capInsets: cc.Rect, ...args: any[]): any;
        /** Returns pressed renderer cap insets. */
        getCapInsetsPressedRenderer(...args: any[]): cc.Rect;
        /** Sets capinsets for button, if button is using scale9 renderer. */
        setCapInsetsDisabledRenderer(capInsets: cc.Rect, ...args: any[]): any;
        /** Returns disable renderer cap insets. */
        getCapInsetsDisabledRenderer(...args: any[]): cc.Rect;
        /** Gets the Virtual Renderer of widget. */
        getVirtualRenderer(...args: any[]): any;
        /** Changes if button can be clicked zoom effect. */
        setPressedActionEnabled(enabled: boolean, ...args: any[]): any;
        /** Sets title text to ccui.Button */
        setTitleText(text: string, ...args: any[]): any;
        /** Returns title text of ccui.Button */
        getTitleText(...args: any[]): string;
        /** Sets title color to ccui.Button. */
        setTitleColor(color: cc.Color, ...args: any[]): any;
        /** Returns title color of ccui.Button */
        getTitleColor(...args: any[]): cc.Color;
        /** Sets title fontSize to ccui.Button */
        setTitleFontSize(size: cc.Size, ...args: any[]): any;
        /** Returns title fontSize of ccui.Button. */
        getTitleFontSize(...args: any[]): number;
        /** When user pressed the button, the button will zoom to a scale. */
        setZoomScale(scale: any, ...args: any[]): any;
        /** Returns a zoom scale */
        getZoomScale(...args: any[]): any;
        /** Returns the normalize of texture size */
        getNormalTextureSize(...args: any[]): cc.Size;
        /** Sets title fontName to ccui.Button. */
        setTitleFontName(fontName: string, ...args: any[]): any;
        /** Get the title renderer. */
        getTitleRenderer(...args: any[]): cc.LabelTTF;
        /** Gets title fontName of ccui.Button. */
        getTitleFontName(...args: any[]): string;
        /** Returns the "class name" of widget. */
        getDescription(...args: any[]): any;
    }
    namespace Button {
        /** allocates and initializes a UIButton.
         * @deprecated since v3.0, please use new ccui.Button() instead. */
        function create(normalImage?: any, selectedImage?: any, disableImage?: any, texType?: any, ...args: any[]): ccui.Button;
        /** The normal renderer's zOrder value of ccui.Button. */
        const NORMAL_RENDERER_ZORDER: any;
        /** The pressed renderer's zOrder value ccui.Button. */
        const PRESSED_RENDERER_ZORDER: any;
        /** The disabled renderer's zOrder value of ccui.Button. */
        const DISABLED_RENDERER_ZORDER: any;
        /** The title renderer's zOrder value of ccui.Button. */
        const TITLE_RENDERER_ZORDER: any;
        /** the zoom action time step of ccui.Button */
        const ZOOM_ACTION_TIME_STEP: any;
        const SYSTEM: any;
        const TTF: any;
    }
}
