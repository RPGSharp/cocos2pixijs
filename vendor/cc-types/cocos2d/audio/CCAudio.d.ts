// Type declarations for src/cocos2d/audio/CCAudio.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** Encapsulate DOM and webAudio */
    class Audio {
        constructor(...args: any[]);
    }
    interface Audio {
        ctor(...args: any[]): any;
        setBuffer(buffer: any, ...args: any[]): any;
        setElement(element: any, ...args: any[]): any;
        play(offset: any, loop?: any, ...args: any[]): any;
        getPlaying(...args: any[]): any;
        stop(...args: any[]): any;
        pause(...args: any[]): any;
        resume(...args: any[]): any;
        setVolume(volume: any, ...args: any[]): any;
        getVolume(...args: any[]): any;
        cloneNode(...args: any[]): any;
    }
    const audioEngine: any;
    namespace Audio {
        function touchStart(...args: any[]): any;
        function WebAudio(...args: any[]): any;
        const bindTouch: any;
        const touchPlayList: any[];
    }
}
