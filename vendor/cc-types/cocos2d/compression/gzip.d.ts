// Type declarations for src/cocos2d/compression/gzip.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    namespace Codec {
        class GZip {
            constructor(...args: any[]);
        }
        interface GZip {
            /** gunzip */
            gunzip(...args: any[]): any[];
            readByte(...args: any[]): any;
            byteAlign(...args: any[]): any;
            readBit(...args: any[]): any;
            readBits(a: any, ...args: any[]): any;
            flushBuffer(...args: any[]): any;
            addBuffer(a: any, ...args: any[]): any;
            IsPat(...args: any[]): any;
            Rec(...args: any[]): any;
            CreateTree(currentTree: any, numval?: any, lengths?: any, show?: any, ...args: any[]): any;
            DecodeValue(currentTree: any, ...args: any[]): any;
            DeflateLoop(...args: any[]): any;
            unzipFile(name: any, ...args: any[]): any;
            nextFile(...args: any[]): any;
            skipdir(...args: any[]): any;
        }
        /** See cc.Codec.GZip.gunzip. */
        function GZip(data: any[] | string, ...args: any[]): any;
        namespace GZip {
            /** Unzips the gzipped data of the 'data' argument. */
            function gunzip(The: any, ...args: any[]): string;
            function HufNode(...args: any[]): any;
            const LITERALS: number;
            const NAMEMAX: number;
            const bitReverse: any[];
            const cplens: any[];
            const cplext: any[];
            const cpdist: any[];
            const cpdext: any[];
            const border: any[];
        }
    }
}
