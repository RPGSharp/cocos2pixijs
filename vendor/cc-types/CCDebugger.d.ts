// Type declarations for src/CCDebugger.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** Init Debug setting. */
    function _initDebugSetting(mode: number, ...args: any[]): any;
    function _logToWebPage(...args: any[]): any;
    function _formatString(...args: any[]): any;
    function error(...args: any[]): any;
    function assert(...args: any[]): any;
    function warn(...args: any[]): any;
    function log(...args: any[]): any;
}
