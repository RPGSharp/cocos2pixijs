// Type declarations for src/cocos2d/core/platform/CCCommon.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** get image format by image data */
    function getImageFormatByData(imgData: any[], ...args: any[]): number;
    /** Key map for keyboard event */
    const KEY: any;
    /** Image Format:JPG */
    const FMT_JPG: number;
    /** Image Format:PNG */
    const FMT_PNG: number;
    /** Image Format:TIFF */
    const FMT_TIFF: number;
    /** Image Format:RAWDATA */
    const FMT_RAWDATA: number;
    /** Image Format:WEBP */
    const FMT_WEBP: number;
    /** Image Format:UNKNOWN */
    const FMT_UNKNOWN: number;
}
