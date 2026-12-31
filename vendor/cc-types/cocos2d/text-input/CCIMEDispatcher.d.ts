// Type declarations for src/cocos2d/text-input/CCIMEDispatcher.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** Input method editor delegate. */
    class IMEDelegate {
        constructor(...args: any[]);
    }
    interface IMEDelegate extends cc.Class {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. */
        ctor(...args: any[]): any;
        /** Remove delegate */
        removeDelegate(...args: any[]): any;
        /** Remove delegate */
        attachWithIME(...args: any[]): boolean;
        /** Detach with IME */
        detachWithIME(...args: any[]): boolean;
        /** Decide the delegate instance is ready for receive ime message or not.<br /> */
        canAttachWithIME(...args: any[]): boolean;
        /** When the delegate detach with IME, this method call by CCIMEDispatcher. */
        didAttachWithIME(...args: any[]): any;
        /** Decide the delegate instance can stop receive ime message or not. */
        canDetachWithIME(...args: any[]): boolean;
        /** When the delegate detach with IME, this method call by CCIMEDispatcher. */
        didDetachWithIME(...args: any[]): any;
        /** Called by CCIMEDispatcher when some text input from IME. */
        insertText(text: any, len?: any, ...args: any[]): any;
        /** Called by CCIMEDispatcher when user clicked the backward key. */
        deleteBackward(...args: any[]): any;
        /** Called by CCIMEDispatcher for get text which delegate already has. */
        getContentText(...args: any[]): string;
        keyboardWillShow(info: any, ...args: any[]): any;
        keyboardDidShow(info: any, ...args: any[]): any;
        keyboardWillHide(info: any, ...args: any[]): any;
        keyboardDidHide(info: any, ...args: any[]): any;
    }
    /** cc.imeDispatcher is a singleton object which manage input message dispatching. */
    class IMEDispatcher {
        constructor(...args: any[]);
    }
    interface IMEDispatcher {
        ctor(...args: any[]): any;
        init(...args: any[]): any;
        dispatchInsertText(text: any, len?: any, ...args: any[]): any;
        dispatchDeleteBackward(...args: any[]): any;
        getContentText(...args: any[]): any;
        dispatchKeyboardWillShow(info: any, ...args: any[]): any;
        dispatchKeyboardDidShow(info: any, ...args: any[]): any;
        dispatchKeyboardWillHide(info: any, ...args: any[]): any;
        dispatchKeyboardDidHide(info: any, ...args: any[]): any;
        addDelegate(delegate: any, ...args: any[]): any;
        attachDelegateWithIME(delegate: any, ...args: any[]): any;
        detachDelegateWithIME(delegate: any, ...args: any[]): any;
        removeDelegate(delegate: any, ...args: any[]): any;
        processKeycode(keyCode: any, ...args: any[]): any;
    }
    class imeDispatcher {
        constructor(...args: any[]);
    }
    interface imeDispatcher {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. */
        ctor(...args: any[]): any;
        /** Dispatch the input text from ime */
        dispatchInsertText(text: string, len?: number, ...args: any[]): any;
        /** Dispatch the delete backward operation */
        dispatchDeleteBackward(...args: any[]): any;
        /** Get the content text, which current CCIMEDelegate which attached with IME has. */
        getContentText(...args: any[]): string;
        /** Dispatch keyboard notification */
        dispatchKeyboardWillShow(info: any, ...args: any[]): any;
        /** Dispatch keyboard notification */
        dispatchKeyboardDidShow(info: any, ...args: any[]): any;
        /** Dispatch keyboard notification */
        dispatchKeyboardWillHide(info: any, ...args: any[]): any;
        /** Dispatch keyboard notification */
        dispatchKeyboardDidHide(info: any, ...args: any[]): any;
        /** Add delegate to concern ime msg */
        addDelegate(delegate: cc.IMEDelegate, ...args: any[]): any;
        /** Attach the pDeleate with ime. */
        attachDelegateWithIME(delegate: cc.IMEDelegate, ...args: any[]): boolean;
        /** Detach the pDeleate with ime. */
        detachDelegateWithIME(delegate: cc.IMEDelegate, ...args: any[]): boolean;
        /** Remove the delegate from the delegates who concern ime msg */
        removeDelegate(delegate: cc.IMEDelegate, ...args: any[]): any;
        /** Process keydown's keycode */
        processKeycode(keyCode: number, ...args: any[]): any;
        init(...args: any[]): any;
    }
    /** IME Keyboard Notification Info structure */
    function IMEKeyboardNotificationInfo(begin: cc.Rect, end?: cc.Rect, duration?: number, ...args: any[]): any;
    namespace IMEDispatcher {
        /** Create the cc.IMEDispatcher.Imp Object. <br /> */
        class Impl {
            constructor(...args: any[]);
        }
        interface Impl extends cc.Class {
            /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. */
            ctor(...args: any[]): any;
            /** Find delegate */
            findDelegate(delegate: cc.IMEDelegate, ...args: any[]): any;
        }
    }
}
