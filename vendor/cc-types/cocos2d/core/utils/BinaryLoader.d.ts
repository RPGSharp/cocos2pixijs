// Type declarations for src/cocos2d/core/utils/BinaryLoader.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    function _convertResponseBodyToText(...args: any[]): any;
    interface Loader {
        /** Load binary data by url. */
        loadBinary(url: string, cb?: Function, ...args: any[]): any;
        /** Load binary data by url synchronously */
        loadBinarySync(url: string, ...args: any[]): Uint8Array;
        _str2Uint8Array(...args: any[]): any;
    }
}
