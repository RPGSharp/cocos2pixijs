// Type declarations for src/extensions/ccui/uiwidgets/UITextField.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccui {
    class TextField {
        constructor(...args: any[]);
    }
    interface TextField extends ccui.Widget {
        /** The content string of the label */
        "string": string;
        /** The place holder of the text field */
        placeHolder: string;
        /** The text field font with a style string: e.g. "18px Verdana" */
        font: string;
        /** The text field font name */
        fontName: string;
        /** The text field font size */
        fontSize: number;
        /** Indicate whether max length limit is enabled */
        maxLengthEnabled: boolean;
        /** The max length of the text field */
        maxLength: number;
        /** Indicate whether the text field is for entering password */
        passwordEnabled: boolean;
        /** allocates and initializes a UITextField. */
        ctor(...args: any[]): any;
        /** Calls parent class' onEnter and schedules update function. */
        onEnter(...args: any[]): any;
        /** Sets touch size of ccui.TextField. */
        setTouchSize(size: cc.Size, ...args: any[]): any;
        /** Sets whether use touch area. */
        setTouchAreaEnabled(enable: any, ...args: any[]): any;
        /** Checks a point if is in ccui.TextField's space */
        hitTest(pt: cc.Point, ...args: any[]): any;
        /** Returns touch size of ccui.TextField. */
        getTouchSize(...args: any[]): cc.Size;
        /** Changes the string value of textField.
         * @deprecated since v3.0, please use setString instead. */
        setText(text: string, ...args: any[]): any;
        /** Changes the string value of textField. */
        setString(text: string, ...args: any[]): any;
        /** Sets the placeholder string. <br /> */
        setPlaceHolder(value: string, ...args: any[]): any;
        /** Returns the placeholder string. */
        getPlaceHolder(...args: any[]): string;
        /** Returns the color of ccui.TextField's place holder. */
        getPlaceHolderColor(...args: any[]): cc.Color;
        /** Sets the place holder color to ccui.TextField. */
        setPlaceHolderColor(color: any, ...args: any[]): any;
        /** Sets the text color to ccui.TextField */
        setTextColor(textColor: any, ...args: any[]): any;
        /** Sets font size for ccui.TextField. */
        setFontSize(size: number, ...args: any[]): any;
        /** Gets font size of ccui.TextField. */
        getFontSize(...args: any[]): number;
        /** Sets font name for ccui.TextField */
        setFontName(name: string, ...args: any[]): any;
        /** Returns font name of ccui.TextField. */
        getFontName(...args: any[]): string;
        /** detach with IME */
        didNotSelectSelf(...args: any[]): any;
        /** Returns textField string value
         * @deprecated since v3.0, please use getString instead. */
        getStringValue(...args: any[]): string;
        /** Returns string value of ccui.TextField. */
        getString(...args: any[]): string;
        /** Returns the length of ccui.TextField. */
        getStringLength(...args: any[]): number;
        /** The touch began event callback handler. */
        onTouchBegan(touchPoint?: any, unusedEvent?: any, ...args: any[]): any;
        /** Sets Whether to open string length limit for ccui.TextField. */
        setMaxLengthEnabled(enable: boolean, ...args: any[]): any;
        /** Returns Whether to open string length limit. */
        isMaxLengthEnabled(...args: any[]): boolean;
        /** Sets the max length of ccui.TextField. Only when you turn on the string length limit, it is valid. */
        setMaxLength(length: any, ...args: any[]): any;
        /** Returns the max length of ccui.TextField. */
        getMaxLength(...args: any[]): any;
        /** Sets whether to open setting string as password character. */
        setPasswordEnabled(enable: boolean, ...args: any[]): any;
        /** Returns whether to open setting string as password character. */
        isPasswordEnabled(...args: any[]): boolean;
        /** Sets the password style character, Only when you turn on setting string as password character, it is valid. */
        setPasswordStyleText(styleText: any, ...args: any[]): any;
        /** Returns the password style character. */
        getPasswordStyleText(...args: any[]): string;
        /** Returns whether attach with IME. */
        getAttachWithIME(...args: any[]): boolean;
        /** Sets attach with IME. */
        setAttachWithIME(attach: boolean, ...args: any[]): any;
        /** Returns whether detach with IME. */
        getDetachWithIME(...args: any[]): boolean;
        /** Sets detach with IME. */
        setDetachWithIME(detach: boolean, ...args: any[]): any;
        /** Returns insertText string of ccui.TextField. */
        getInsertText(...args: any[]): string;
        /** Sets insertText string to ccui.TextField. */
        setInsertText(insertText: string, ...args: any[]): any;
        /** Returns the delete backward of ccui.TextField. */
        getDeleteBackward(...args: any[]): boolean;
        /** Sets the delete backward of ccui.TextField. */
        setDeleteBackward(deleteBackward: boolean, ...args: any[]): any;
        /** Adds event listener to cuci.TextField.
         * @deprecated since v3.0, please use addEventListener instead. */
        addEventListenerTextField(selector?: any, target?: Function, ...args: any[]): any;
        /** Adds event listener callback. */
        addEventListener(selector?: any, target?: Function, ...args: any[]): any;
        /** Returns the ccui.TextField's content size. */
        getVirtualRendererSize(...args: any[]): any;
        /** Returns the renderer of ccui.TextField. */
        getVirtualRenderer(...args: any[]): any;
        /** Returns the "class name" of ccui.TextField. */
        getDescription(...args: any[]): any;
        /** Open keyboard and receive input text. */
        attachWithIME(...args: any[]): boolean;
        /** Sets the text area size to ccui.TextField. */
        setTextAreaSize(size: cc.Size, ...args: any[]): any;
        /** Sets the text horizontal alignment of ccui.TextField. */
        setTextHorizontalAlignment(alignment: any, ...args: any[]): any;
        /** Sets the text vertical alignment of ccui.TextField. */
        setTextVerticalAlignment(alignment: any, ...args: any[]): any;
        update(dt: any, ...args: any[]): any;
        getAutoRenderSize(...args: any[]): any;
    }
    class _TextFieldRenderer {
        constructor(...args: any[]);
    }
    interface _TextFieldRenderer extends cc.TextFieldTTF {
        ctor(...args: any[]): any;
        onEnter(...args: any[]): any;
        onTextFieldAttachWithIME(sender: any, ...args: any[]): any;
        onTextFieldInsertText(sender: any, text?: any, len?: any, ...args: any[]): any;
        onTextFieldDeleteBackward(sender: any, delText?: any, nLen?: any, ...args: any[]): any;
        onTextFieldDetachWithIME(sender: any, ...args: any[]): any;
        insertText(text?: any, len?: any, ...args: any[]): any;
        deleteBackward(...args: any[]): any;
        openIME(...args: any[]): any;
        closeIME(...args: any[]): any;
        setMaxLengthEnabled(enable: any, ...args: any[]): any;
        isMaxLengthEnabled(...args: any[]): any;
        setMaxLength(length: any, ...args: any[]): any;
        getMaxLength(...args: any[]): any;
        getCharCount(...args: any[]): any;
        setPasswordEnabled(enable: any, ...args: any[]): any;
        isPasswordEnabled(...args: any[]): any;
        setPasswordStyleText(styleText: any, ...args: any[]): any;
        setPasswordText(text: any, ...args: any[]): any;
        setAttachWithIME(attach: any, ...args: any[]): any;
        getAttachWithIME(...args: any[]): any;
        setDetachWithIME(detach: any, ...args: any[]): any;
        getDetachWithIME(...args: any[]): any;
        setInsertText(insert: any, ...args: any[]): any;
        getInsertText(...args: any[]): any;
        setDeleteBackward(deleteBackward: any, ...args: any[]): any;
        getDeleteBackward(...args: any[]): any;
        onDraw(sender: any, ...args: any[]): any;
    }
    namespace TextField {
        /** Creates a ccui.TextField.
         * @deprecated since v3.0, please use new ccui.TextField() instead. */
        function create(placeholder: string, fontName?: string, fontSize?: number, ...args: any[]): ccui.TextField;
        /** The attach with IME event flag of ccui.TextField */
        const EVENT_ATTACH_WITH_IME: any;
        /** The detach with IME event flag of ccui.TextField */
        const EVENT_DETACH_WITH_IME: any;
        /** The insert text event flag of ccui.TextField */
        const EVENT_INSERT_TEXT: any;
        /** The delete backward event flag of ccui.TextField */
        const EVENT_DELETE_BACKWARD: any;
        /** The zOrder value of ccui.TextField's renderer. */
        const RENDERER_ZORDER: any;
    }
    namespace _TextFieldRenderer {
        function create(...args: any[]): any;
    }
}
