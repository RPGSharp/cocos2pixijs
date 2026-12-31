// Type declarations for src/cocos2d/text-input/CCTextFieldTTF.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** Text field delegate */
    class TextFieldDelegate {
        constructor(...args: any[]);
    }
    interface TextFieldDelegate extends cc.Class {
        /** If the sender doesn't want to attach with IME, return true; */
        onTextFieldAttachWithIME(sender: cc.TextFieldTTF, ...args: any[]): boolean;
        /** If the sender doesn't want to detach with IME, return true; */
        onTextFieldDetachWithIME(sender: cc.TextFieldTTF, ...args: any[]): boolean;
        /** If the sender doesn't want to insert the text, return true; */
        onTextFieldInsertText(sender: cc.TextFieldTTF, text?: string, len?: number, ...args: any[]): boolean;
        /** If the sender doesn't want to delete the delText, return true; */
        onTextFieldDeleteBackward(sender: cc.TextFieldTTF, delText?: string, len?: number, ...args: any[]): boolean;
        /** If doesn't want draw sender as default, return true. */
        onDraw(sender: cc.TextFieldTTF, ...args: any[]): boolean;
    }
    /** A simple text input field with TTF font. */
    class TextFieldTTF {
        constructor(placeholder: string, dimensions?: cc.Size, alignment?: number, fontName?: string, fontSize?: number, ...args: any[]);
    }
    interface TextFieldTTF extends cc.LabelTTF {
        /** Delegate */
        delegate: cc.Node;
        /** <@readonly> Characators count */
        charCount: number;
        /** Place holder for the field */
        placeHolder: string;
        colorSpaceHolder: cc.Color;
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. <br /> */
        ctor(...args: any[]): any;
        /** Gets the delegate. */
        getDelegate(...args: any[]): cc.Node;
        /** Set the delegate. */
        setDelegate(value: cc.Node, ...args: any[]): any;
        /** Gets the char count. */
        getCharCount(...args: any[]): number;
        /** Returns the color of space holder. */
        getColorSpaceHolder(...args: any[]): cc.Color;
        /** Sets the color of space holder. */
        setColorSpaceHolder(value: cc.Color, ...args: any[]): any;
        /** Sets the color of cc.TextFieldTTF's text. */
        setTextColor(textColor: cc.Color, ...args: any[]): any;
        /** Initializes the cc.TextFieldTTF with a font name, alignment, dimension and font size */
        initWithPlaceHolder(placeholder: string, dimensions?: cc.Size, alignment?: number, fontName?: string, fontSize?: number, ...args: any[]): boolean;
        /** Input text property */
        setString(text: string, ...args: any[]): any;
        /** Gets the string */
        getString(...args: any[]): string;
        /** Set the place holder. <br /> */
        setPlaceHolder(text: string, ...args: any[]): any;
        /** Gets the place holder. <br /> */
        getPlaceHolder(...args: any[]): string;
        /** Render function using the canvas 2d context or WebGL context, internal usage only, please do not call this function. */
        draw(ctx: CanvasRenderingContext2D | WebGLRenderingContext, ...args: any[]): any;
        /** Open keyboard and receive input text. */
        attachWithIME(...args: any[]): boolean;
        /** End text input  and close keyboard. */
        detachWithIME(...args: any[]): boolean;
        /** Return whether to allow attach with IME. */
        canAttachWithIME(...args: any[]): boolean;
        /** When the delegate detach with IME, this method call by CCIMEDispatcher. */
        didAttachWithIME(...args: any[]): any;
        /** Return whether to allow detach with IME. */
        canDetachWithIME(...args: any[]): boolean;
        /** When the delegate detach with IME, this method call by CCIMEDispatcher. */
        didDetachWithIME(...args: any[]): any;
        /** Delete backward */
        deleteBackward(...args: any[]): any;
        /** Remove delegate */
        removeDelegate(...args: any[]): any;
        /** Sets the input tip message to show on mobile browser.  (mobile Web only) */
        setTipMessage(tipMessage: any, ...args: any[]): any;
        /** Gets the input tip message to show on mobile browser.   (mobile Web only) */
        getTipMessage(...args: any[]): any;
        /** Append the text. <br /> */
        insertText(text: string, len?: number, ...args: any[]): any;
        /** Gets the input text. */
        getContentText(...args: any[]): string;
        onEnter(...args: any[]): any;
        onExit(...args: any[]): any;
        keyboardWillShow(info: any, ...args: any[]): any;
        keyboardDidShow(info: any, ...args: any[]): any;
        keyboardWillHide(info: any, ...args: any[]): any;
        keyboardDidHide(info: any, ...args: any[]): any;
    }
    namespace TextFieldTTF {
        /** Please use new TextFieldTTF instead. <br />
         * @deprecated since v3.0 Please use new TextFieldTTF instead. */
        function create(placeholder: string, dimensions?: cc.Size, alignment?: number, fontName?: string, fontSize?: number, ...args: any[]): any;
    }
}
