// Type declarations for src/cocos2d/effects/CCGrabber.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** FBO class that grabs the the contents of the screen */
    class Grabber {
        constructor(...args: any[]);
    }
    interface Grabber extends cc.Class {
        /** constructor of cc.Grabber */
        ctor(...args: any[]): any;
        /** grab */
        grab(texture: cc.Texture2D, ...args: any[]): any;
        /** should be invoked before drawing */
        beforeRender(texture: cc.Texture2D, ...args: any[]): any;
        /** should be invoked after drawing */
        afterRender(texture: cc.Texture2D, ...args: any[]): any;
        /** delete FBO */
        destroy(...args: any[]): any;
    }
}
