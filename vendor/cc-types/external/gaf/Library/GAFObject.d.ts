// Type declarations for src/external/gaf/Library/GAFObject.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace gaf {
    class Object {
        constructor(...args: any[]);
    }
    interface Object {
        setAnimationStartedNextLoopDelegate(delegate: Function, ...args: any[]): any;
        setAnimationFinishedPlayDelegate(delegate: Function, ...args: any[]): any;
        setLooped(looped: boolean, ...args: any[]): any;
        getBoundingBoxForCurrentFrame(...args: any[]): cc.Rect;
        setFps(fps: number, ...args: any[]): any;
        getObjectByName(name: string, ...args: any[]): gaf.Object;
        clearSequence(...args: any[]): any;
        getIsAnimationRunning(...args: any[]): boolean;
        getSequences(...args: any[]): any;
        gotoAndStop(value: number | string, ...args: any[]): boolean;
        getStartFrame(frameLabel: string, ...args: any[]): number;
        setFramePlayedDelegate(delegate: Function, ...args: any[]): any;
        getCurrentFrameIndex(...args: any[]): number;
        getTotalFrameCount(...args: any[]): number;
        start(...args: any[]): any;
        stop(...args: any[]): any;
        isVisibleInCurrentFrame(...args: any[]): boolean;
        isDone(...args: any[]): boolean;
        playSequence(name: string, looped?: boolean, resume?: boolean, ...args: any[]): boolean;
        isReversed(...args: any[]): boolean;
        setSequenceDelegate(delegate: Function, ...args: any[]): any;
        setFrame(index: number, ...args: any[]): boolean;
        setControlDelegate(func: Function, ...args: any[]): any;
        getEndFrame(frameLabel: string, ...args: any[]): number;
        pauseAnimation(...args: any[]): any;
        gotoAndPlay(value: number | string, ...args: any[]): boolean;
        isLooped(...args: any[]): boolean;
        resumeAnimation(...args: any[]): any;
        setReversed(reversed: boolean, ...args: any[]): any;
        hasSequences(...args: any[]): boolean;
        getFps(...args: any[]): number;
        setLocator(locator: boolean, ...args: any[]): any;
        ctor(...args: any[]): any;
        setExternalTransform(affineTransform: any, ...args: any[]): any;
        getExternalTransform(...args: any[]): any;
        setAnimationRunning(...args: any[]): any;
        isVisible(...args: any[]): any;
        visit(parentCmd: any, ...args: any[]): any;
        setAnchorPoint(point: any, y?: any, ...args: any[]): any;
    }
    function _stateHasCtx(...args: any[]): any;
    namespace Object {
        function _createNullObject(...args: any[]): any;
    }
}
