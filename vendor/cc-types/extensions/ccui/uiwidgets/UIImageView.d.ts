// Type declarations for src/extensions/ccui/uiwidgets/UIImageView.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccui {
    /** The ImageView control of Cocos GUI */
    class ImageView {
        constructor(...args: any[]);
    }
    interface ImageView extends ccui.Widget {
        /** allocates and initializes a ccui.ImageView. */
        ctor(...args: any[]): any;
        /** Loads textures for button. */
        loadTexture(fileName: string, texType?: any, ...args: any[]): any;
        /** Sets texture rect */
        setTextureRect(rect: cc.Rect, ...args: any[]): any;
        /** Sets if button is using scale9 renderer. */
        setScale9Enabled(able: boolean, ...args: any[]): any;
        /** Returns ImageView is using scale9 renderer or not. */
        isScale9Enabled(...args: any[]): boolean;
        /** Ignore the imageView's custom size, true that imageView will ignore it's custom size, use renderer's content size, false otherwise. */
        ignoreContentAdaptWithSize(ignore: boolean, ...args: any[]): any;
        /** Sets capinsets for button, if button is using scale9 renderer. */
        setCapInsets(capInsets: cc.Rect, ...args: any[]): any;
        /** Returns cap insets of ccui.ImageView. */
        getCapInsets(...args: any[]): cc.Rect;
        /** Returns the image's texture size. */
        getVirtualRendererSize(...args: any[]): any;
        /** Returns the renderer of ccui.ImageView */
        getVirtualRenderer(...args: any[]): any;
        /** Returns the "class name" of ccui.ImageView. */
        getDescription(...args: any[]): any;
        /** Sets _customSize of ccui.Widget, if ignoreSize is true, the content size is its renderer's contentSize, otherwise the content size is parameter. */
        setContentSize(contentSize: cc.Size | number, height?: number, ...args: any[]): any;
    }
    namespace ImageView {
        /** Allocates and initializes a UIImageView.
         * @deprecated since v3.0, please use new ccui.ImageView() instead. */
        function create(imageFileName: any, texType?: number, ...args: any[]): ccui.ImageView;
        /** The zOrder value of ccui.ImageView's renderer. */
        const RENDERER_ZORDER: any;
    }
}
