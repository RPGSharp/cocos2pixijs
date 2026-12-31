// Type declarations for src/extensions/editbox/CCEditBox.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    class EditBoxDelegate {
        constructor(...args: any[]);
    }
    interface EditBoxDelegate extends cc.Class {
        /** This method is called when an edit box gains focus after keyboard is shown. */
        editBoxEditingDidBegin(sender: cc.EditBox, ...args: any[]): any;
        /** This method is called when an edit box loses focus after keyboard is hidden. */
        editBoxEditingDidEnd(sender: cc.EditBox, ...args: any[]): any;
        /** This method is called when the edit box text was changed. */
        editBoxTextChanged(sender: cc.EditBox, text?: string, ...args: any[]): any;
        /** This method is called when the return button was pressed. */
        editBoxReturn(sender: cc.EditBox, ...args: any[]): any;
    }
    /** <p>cc.EditBox is a brief Class for edit box.<br/> */
    class EditBox {
        constructor(...args: any[]);
    }
    interface EditBox extends cc.Node {
        /** Content string of edit box */
        "string": string;
        /** Max length of the content string */
        maxLength: string;
        /** <@writeonly> Config font of edit box */
        font: string;
        /** <@writeonly> Config font name of edit box */
        fontName: string;
        /** <@writeonly> Config font size of edit box */
        fontSize: number;
        /** <@writeonly> Config font color of edit box */
        fontColor: cc.Color;
        /** Place holder of edit box */
        placeHolder: string;
        /** <@writeonly> Config font of place holder */
        placeHolderFont: string;
        /** <@writeonly> Config font name of place holder */
        placeHolderFontName: string;
        /** <@writeonly> Config font size of place holder */
        placeHolderFontSize: number;
        /** <@writeonly> Config font color of place holder */
        placeHolderFontColor: cc.Color;
        /** <@writeonly> Input flag of edit box, one of the EditBoxInputFlag constants. e.g.cc.EDITBOX_INPUT_FLAG_PASSWORD */
        inputFlag: number;
        /** <@writeonly> Delegate of edit box */
        delegate: any;
        /** <@writeonly> Input mode of the edit box. Value should be one of the EditBoxInputMode constants. */
        inputMode: number;
        /** <@writeonly> Return type of edit box, value should be one of the KeyboardReturnType constants. */
        returnType: number;
        placeholder: string;
        placeholderFont: any;
        placeholderFontName: any;
        placeholderFontSize: any;
        placeholderFontColor: any;
        /** constructor of cc.EditBox */
        ctor(...args: any[]): any;
        /** Sets the font. */
        setFont(fontName: string, fontSize?: number, ...args: any[]): any;
        /** Sets fontName */
        setFontName(fontName: string, ...args: any[]): any;
        /** Sets fontSize */
        setFontSize(fontSize: number, ...args: any[]): any;
        /** Sets the text entered in the edit box. */
        setString(text: any, ...args: any[]): any;
        /** Sets the font color of the widget's text. */
        setFontColor(color: cc.Color, ...args: any[]): any;
        /** Sets the maximum input length of the edit box. <br/> */
        setMaxLength(maxLength: number, ...args: any[]): any;
        /** Gets the maximum input length of the edit box. */
        getMaxLength(...args: any[]): number;
        /** Sets a text in the edit box that acts as a placeholder when an edit box is empty. */
        setPlaceHolder(text: any, ...args: any[]): any;
        /** Sets the placeholder's font. */
        setPlaceholderFont(fontName: string, fontSize?: number, ...args: any[]): any;
        /** Sets the placeholder's fontName. */
        setPlaceholderFontName(fontName: string, ...args: any[]): any;
        /** Sets the placeholder's fontSize. */
        setPlaceholderFontSize(fontSize: number, ...args: any[]): any;
        /** Sets the font color of the placeholder text when the edit box is empty. */
        setPlaceholderFontColor(color: cc.Color, ...args: any[]): any;
        /** Sets the input flags that are to be applied to the edit box. */
        setInputFlag(inputFlag: number, ...args: any[]): any;
        /** Gets the input string of the edit box. */
        getString(...args: any[]): any;
        /** Init edit box with specified size. */
        initWithSizeAndBackgroundSprite(size: cc.Size, normal9SpriteBg?: any, ...args: any[]): any;
        /** Sets the delegate for edit box. */
        setDelegate(delegate: cc.EditBoxDelegate, ...args: any[]): any;
        /** Gets the text in the edit box that acts as a placeholder when an */
        getPlaceHolder(...args: any[]): string;
        /** Sets the input mode of the edit box. */
        setInputMode(inputMode: number, ...args: any[]): any;
        /** Sets the return type that are to be applied to the edit box. */
        setReturnType(returnType: number, ...args: any[]): any;
        initWithBackgroundColor(size: cc.Size, bgColor?: any, ...args: any[]): any;
        setTouchEnabled(enable: any, ...args: any[]): any;
        setContentSize(width?: any, height?: any, ...args: any[]): any;
        setVisible(visible?: any, ...args: any[]): any;
        createDomElementIfNeeded(...args: any[]): any;
        setTabIndex(index: any, ...args: any[]): any;
        getTabIndex(...args: any[]): any;
        setFocus(...args: any[]): any;
        isFocused(...args: any[]): any;
        stayOnTop(flag: any, ...args: any[]): any;
        cleanup(...args: any[]): any;
        setLineHeight(lineHeight: any, ...args: any[]): any;
        getBackgroundSprite(...args: any[]): any;
    }
    const KEYBOARD_RETURNTYPE_DEFAULT: number;
    const KEYBOARD_RETURNTYPE_DONE: number;
    const KEYBOARD_RETURNTYPE_SEND: number;
    const KEYBOARD_RETURNTYPE_SEARCH: number;
    const KEYBOARD_RETURNTYPE_GO: number;
    /** The EditBoxInputMode defines the type of text that the user is allowed * to enter. */
    const EDITBOX_INPUT_MODE_ANY: number;
    /** The user is allowed to enter an e-mail address. */
    const EDITBOX_INPUT_MODE_EMAILADDR: number;
    /** The user is allowed to enter an integer value. */
    const EDITBOX_INPUT_MODE_NUMERIC: number;
    /** The user is allowed to enter a phone number. */
    const EDITBOX_INPUT_MODE_PHONENUMBER: number;
    /** The user is allowed to enter a URL. */
    const EDITBOX_INPUT_MODE_URL: number;
    /** The user is allowed to enter a real number value. */
    const EDITBOX_INPUT_MODE_DECIMAL: number;
    /** The user is allowed to enter any text, except for line breaks. */
    const EDITBOX_INPUT_MODE_SINGLELINE: number;
    /** Indicates that the text entered is confidential data that should be */
    const EDITBOX_INPUT_FLAG_PASSWORD: number;
    /** Indicates that the text entered is sensitive data that the */
    const EDITBOX_INPUT_FLAG_SENSITIVE: number;
    /** This flag is a hint to the implementation that during text editing, */
    const EDITBOX_INPUT_FLAG_INITIAL_CAPS_WORD: number;
    /** This flag is a hint to the implementation that during text editing, */
    const EDITBOX_INPUT_FLAG_INITIAL_CAPS_SENTENCE: number;
    /** Capitalize all characters automatically. */
    const EDITBOX_INPUT_FLAG_INITIAL_CAPS_ALL_CHARACTERS: number;
    namespace EditBox {
        /** create a edit box with size and background-color or
         * @deprecated since v3.0, please use new cc.EditBox(size, normal9SpriteBg, press9SpriteBg, disabled9SpriteBg) instead */
        function create(size: cc.Size, normal9SpriteBg?: any, press9SpriteBg?: any, disabled9SpriteBg?: any, ...args: any[]): cc.EditBox;
        function CanvasRenderCmd(...args: any[]): any;
        function WebGLRenderCmd(...args: any[]): any;
    }
}
