// Type declarations for src/extensions/ccui/uiwidgets/UIVideoPlayer.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccui {
    class VideoPlayer {
        constructor(...args: any[]);
    }
    interface VideoPlayer extends ccui.Widget {
        /** The video path */
        path: string;
        /** Set the video address */
        setURL(address: string, ...args: any[]): any;
        /** Get the video path */
        getURL(...args: any[]): string;
        /** Play the video */
        play(...args: any[]): any;
        /** Pause the video */
        pause(...args: any[]): any;
        /** Resume the video */
        resume(...args: any[]): any;
        /** Stop the video */
        stop(...args: any[]): any;
        /** Jump to the specified point in time */
        seekTo(sec: number, ...args: any[]): any;
        /** Whether the video is playing */
        isPlaying(...args: any[]): any;
        /** Whether to keep the aspect ratio */
        setKeepAspectRatioEnabled(enable: any, ...args: any[]): any;
        /** Set whether the full screen */
        setFullScreenEnabled(enable: any, ...args: any[]): any;
        /** Determine whether already full screen */
        isFullScreenEnabled(...args: any[]): any;
        /** The binding event */
        setEventListener(event: any, callback?: Function, ...args: any[]): any;
        /** Delete events */
        removeEventListener(event: any, ...args: any[]): any;
        /** Trigger playing events */
        onPlayEvent(...args: any[]): any;
        ctor(...args: any[]): any;
        visit(...args: any[]): any;
        isKeepAspectRatioEnabled(...args: any[]): any;
        setContentSize(w?: any, h?: any, ...args: any[]): any;
        cleanup(...args: any[]): any;
        onEnter(...args: any[]): any;
        onExit(...args: any[]): any;
    }
    namespace VideoPlayer {
        function RenderCmd(...args: any[]): any;
        /** The VideoPlayer support list of events */
        const EventType: any;
        const elements: any[];
        const pauseElements: any[];
    }
}
