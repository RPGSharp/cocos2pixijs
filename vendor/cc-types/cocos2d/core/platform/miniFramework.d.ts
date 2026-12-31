// Type declarations for src/cocos2d/core/platform/miniFramework.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    class $ {
        constructor(...args: any[]);
    }
    interface $ {
        className: any;
        rotation: any;
        /** move the element */
        translates(x: number, y?: number, ...args: any[]): cc.$;
        /** rotate the element */
        rotate(x: number, ...args: any[]): cc.$;
        /** resize the element */
        resize(x: number, y?: number, ...args: any[]): cc.$;
        /** skews the element */
        setSkew(x: number, y?: number, ...args: any[]): cc.$;
    }
    /** the dollar sign, classic like jquery, this selector add extra methods to HTMLElement without touching its prototype</br> */
    function $(x: HTMLElement | string, ...args: any[]): cc.$;
    /** Creates a new element, and adds cc.$ methods */
    function $new(x: string, ...args: any[]): cc.$;
    namespace $ {
        function scale(...args: any[]): any;
        function skew(...args: any[]): any;
        function findpos(...args: any[]): any;
        const pfx: any;
        const hd: any;
    }
}
