// Type declarations for src/cocos2d/compression/ZipUtils.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** Unpack a gzipped byte array */
    function unzip(input: any[], ...args: any[]): string;
    /** Unpack a gzipped byte string encoded as base64 */
    function unzipBase64(input: string, ...args: any[]): string;
    /** Unpack a gzipped byte string encoded as base64 */
    function unzipBase64AsArray(input: string, bytes?: number, ...args: any[]): any[];
    /** Unpack a gzipped byte array */
    function unzipAsArray(input: any[], bytes?: number, ...args: any[]): any[];
    /** string to array */
    function StringToArray(input: string, ...args: any[]): any[];
}
