// Type declarations for src/extensions/ccui/uiwidgets/UICheckBox.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccui {
    /** The CheckBox control of Cocos UI. */
    class CheckBox {
        constructor(...args: any[]);
    }
    interface CheckBox extends ccui.Widget {
        /** Indicate whether the check box has been selected */
        selected: boolean;
        /** allocates and initializes a UICheckBox. */
        ctor(...args: any[]): any;
        /** Loads textures for checkbox. */
        loadTextures(backGround: string, backGroundSelected?: string, cross?: string, backGroundDisabled?: string, frontCrossDisabled?: string, texType?: any, ...args: any[]): any;
        /** Loads background texture for checkbox. */
        loadTextureBackGround(backGround: string, texType?: any, ...args: any[]): any;
        /** Loads selected state of background texture for checkbox. */
        loadTextureBackGroundSelected(backGroundSelected: string, texType?: any, ...args: any[]): any;
        /** Loads cross texture for checkbox. */
        loadTextureFrontCross(cross: string, texType?: any, ...args: any[]): any;
        /** Loads disabled state of backGround texture for checkbox. */
        loadTextureBackGroundDisabled(backGroundDisabled: string, texType?: any, ...args: any[]): any;
        /** Loads frontCrossDisabled texture for checkbox. */
        loadTextureFrontCrossDisabled(frontCrossDisabled: string, texType?: any, ...args: any[]): any;
        /** @deprecated since v3.1, please use setSelected. */
        setSelectedState(selected: any, ...args: any[]): any;
        /** Sets the selected state to ccui.CheckBox */
        setSelected(selected: boolean, ...args: any[]): any;
        /** @deprecated since v3.1, please use isSelected. */
        getSelectedState(...args: any[]): any;
        /** Returns the selected state of ccui.CheckBox. */
        isSelected(...args: any[]): any;
        /** add event listener to ccui.CheckBox. it would called when checkbox is selected or unselected.
         * @deprecated since v3.0, please use addEventListener instead. */
        addEventListenerCheckBox(selector: Function, target?: any, ...args: any[]): any;
        /** add a call back function would called when checkbox is selected or unselected. */
        addEventListener(selector: Function, target?: any, ...args: any[]): any;
        /** Returns the content size of Renderer. */
        getVirtualRendererSize(...args: any[]): any;
        /** override "getVirtualRenderer" method of widget. */
        getVirtualRenderer(...args: any[]): any;
        /** Returns the "class name" of widget. */
        getDescription(...args: any[]): any;
        setZoomScale(scale: any, ...args: any[]): any;
        getZoomScale(...args: any[]): any;
    }
    namespace CheckBox {
        /** allocates and initializes a UICheckBox.
         * @deprecated since v3.0, please use new ccui.CheckBox() instead. */
        function create(backGround?: any, backGroundSeleted?: any, cross?: any, backGroundDisabled?: any, frontCrossDisabled?: any, texType?: number, ...args: any[]): ccui.CheckBox;
        /** The selected state of ccui.CheckBox's event. */
        const EVENT_SELECTED: any;
        /** The unselected state of ccui.CheckBox's event. */
        const EVENT_UNSELECTED: any;
        /** The normal background renderer's zOrder */
        const BOX_RENDERER_ZORDER: any;
        /** The selected Background renderer's zOrder */
        const BOX_SELECTED_RENDERER_ZORDER: any;
        /** The disabled Background renderer's zOrder */
        const BOX_DISABLED_RENDERER_ZORDER: any;
        /** The normal front renderer's zOrder */
        const FRONT_CROSS_RENDERER_ZORDER: any;
        /** The disabled front renderer's zOrder */
        const FRONT_CROSS_DISABLED_RENDERER_ZORDER: any;
    }
}
