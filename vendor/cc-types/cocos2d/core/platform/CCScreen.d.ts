// Type declarations for src/cocos2d/core/platform/CCScreen.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** The fullscreen API provides an easy way for web content to be presented using the user's entire screen. */
    class screen {
        constructor(...args: any[]);
    }
    interface screen {
        /** initialize */
        init(...args: any[]): any;
        /** return true if it's full now. */
        fullScreen(...args: any[]): boolean;
        /** change the screen to full mode. */
        requestFullScreen(element: Element, onFullScreenChange?: Function, ...args: any[]): any;
        /** exit the full mode. */
        exitFullScreen(...args: any[]): boolean;
        /** Automatically request full screen with a touch/click event */
        autoFullScreen(element: Element, onFullScreenChange?: Function, ...args: any[]): any;
    }
}
