// Type declarations for src/cocos2d/tilemap/CCTGAlib.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** TGA format */
    class ImageTGA {
        constructor(status: number, type?: number, pixelDepth?: number, width?: number, height?: number, imageData?: any[], flipped?: number, ...args: any[]);
    }
    interface ImageTGA {
        status: any;
        type: any;
        pixelDepth: any;
        width: any;
        height: any;
        imageData: any;
        flipped: any;
    }
    /** Binary Stream Reader */
    class BinaryStreamReader {
        constructor(...args: any[]);
    }
    interface BinaryStreamReader {
        /** <p>The cc.BinaryStreamReader's constructor. <br/> */
        ctor(...args: any[]): any;
        /** Set the binaryData. */
        setBinaryData(binaryData: any, ...args: any[]): any;
        /** Gets the binaryData. */
        getBinaryData(...args: any[]): any;
        readInteger(...args: any[]): any;
        readUnsignedInteger(...args: any[]): any;
        readSingle(...args: any[]): any;
        readShort(...args: any[]): any;
        readUnsignedShort(...args: any[]): any;
        readByte(...args: any[]): any;
        readData(start: any, end?: any, ...args: any[]): any;
        setOffset(offset: any, ...args: any[]): any;
        getOffset(...args: any[]): any;
    }
    /** load the image header field from stream. We only keep those that matter! */
    function tgaLoadHeader(buffer: any[], bufSize?: number, psInfo?: cc.ImageTGA, ...args: any[]): boolean;
    /** loads the image pixels. You shouldn't call this function directly. */
    function tgaLoadImageData(buffer: any[], bufSize?: number, psInfo?: cc.ImageTGA, ...args: any[]): boolean;
    /** converts RGB to grayscale */
    function tgaRGBtogreyscale(psInfo: cc.ImageTGA, ...args: any[]): any;
    /** releases the memory used for the image */
    function tgaDestroy(psInfo: cc.ImageTGA, ...args: any[]): any;
    /** Load RLE image data */
    function tgaLoadRLEImageData(...args: any[]): any;
    /** ImageTGA Flip */
    function tgaFlipImage(psInfo: cc.ImageTGA, ...args: any[]): any;
    function __getSubArray(...args: any[]): any;
    function __setDataToArray(...args: any[]): any;
    const TGA_OK: number;
    const TGA_ERROR_FILE_OPEN: number;
    const TGA_ERROR_READING_FILE: number;
    const TGA_ERROR_INDEXED_COLOR: number;
    const TGA_ERROR_MEMORY: number;
    const TGA_ERROR_COMPRESSED_FILE: number;
}
