// Type declarations for src/cocos2d/particle/CCTIFFReader.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** cc.tiffReader is a singleton object, it's a tiff file reader, it can parse byte array to draw into a canvas */
    class tiffReader {
        constructor(...args: any[]);
    }
    interface tiffReader {
        parseTIFF(tiffData: any[], canvas?: HTMLCanvasElement, ...args: any[]): any;
        getUint8(offset: any, ...args: any[]): any;
        getUint16(offset: any, ...args: any[]): any;
        getUint32(offset: any, ...args: any[]): any;
        checkLittleEndian(...args: any[]): any;
        hasTowel(...args: any[]): any;
        getFieldTypeName(fieldType: any, ...args: any[]): any;
        getFieldTagName(fieldTag: any, ...args: any[]): any;
        getFieldTypeLength(fieldTypeName: any, ...args: any[]): any;
        getFieldValues(fieldTagName: any, fieldTypeName?: any, typeCount?: any, valueOffset?: any, ...args: any[]): any;
        getBytes(numBytes: any, offset?: any, ...args: any[]): any;
        getBits(numBits: any, byteOffset?: any, bitOffset?: any, ...args: any[]): any;
        parseFileDirectory(byteOffset: any, ...args: any[]): any;
        clampColorSample(colorSample: any, bitsPerSample?: any, ...args: any[]): any;
    }
}
