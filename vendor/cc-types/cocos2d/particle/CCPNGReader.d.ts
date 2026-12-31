// Type declarations for src/cocos2d/particle/CCPNGReader.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** A png file reader */
    class PNGReader {
        constructor(...args: any[]);
    }
    interface PNGReader {
        ctor(...args: any[]): any;
        read(bytes: any, ...args: any[]): any;
        readUInt32(...args: any[]): any;
        readUInt16(...args: any[]): any;
        decodePixels(data: any, ...args: any[]): any;
        copyToImageData(imageData: any, pixels?: any, ...args: any[]): any;
        decodePalette(...args: any[]): any;
        render(canvas: any, ...args: any[]): any;
    }
}
