// Type declarations for src/extensions/spine/CCSkeletonAnimation.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace sp {
    /** The skeleton animation of spine. It updates animation's state and skeleton's world transform. */
    class SkeletonAnimation {
        constructor(...args: any[]);
    }
    interface SkeletonAnimation extends sp.Skeleton {
        /** Initializes a sp.SkeletonAnimation. please do not call this function by yourself, you should pass the parameters to constructor to initialize it. */
        init(...args: any[]): any;
        /** Sets animation state data to sp.SkeletonAnimation. */
        setAnimationStateData(stateData: any, ...args: any[]): any;
        /** Mix applies all keyframe values, interpolated for the specified time and mixed with the current values.  <br/> */
        setMix(fromAnimation: string, toAnimation?: string, duration?: number, ...args: any[]): any;
        /** Sets event listener of sp.SkeletonAnimation. */
        setAnimationListener(target: any, callback?: Function, ...args: any[]): any;
        /** Set the current animation. Any queued animations are cleared. */
        setAnimation(trackIndex: number, name?: string, loop?: boolean, ...args: any[]): any;
        /** Adds an animation to be played delay seconds after the current or last queued animation. */
        addAnimation(trackIndex: number, name?: string, loop?: boolean, delay?: number, ...args: any[]): any;
        /** Find animation with specified name */
        findAnimation(name: string, ...args: any[]): any;
        /** Returns track entry by trackIndex. */
        getCurrent(trackIndex: any, ...args: any[]): any;
        /** Clears all tracks of animation state. */
        clearTracks(...args: any[]): any;
        /** Clears track of animation state by trackIndex. */
        clearTrack(trackIndex: number, ...args: any[]): any;
        /** Update will be called automatically every frame if "scheduleUpdate" is called when the node is "live". */
        update(dt: number, ...args: any[]): any;
        /** Set the start event listener. */
        setStartListener(listener: Function, ...args: any[]): any;
        /** Set the interrupt listener */
        setInterruptListener(listener: Function, ...args: any[]): any;
        /** Set the end event listener. */
        setEndListener(listener: Function, ...args: any[]): any;
        /** Set the dispose listener */
        setDisposeListener(listener: Function, ...args: any[]): any;
        setCompleteListener(listener: any, ...args: any[]): any;
        setEventListener(listener: any, ...args: any[]): any;
        setTrackStartListener(entry: any, listener?: any, ...args: any[]): any;
        setTrackInterruptListener(entry: any, listener?: any, ...args: any[]): any;
        setTrackEndListener(entry: any, listener?: any, ...args: any[]): any;
        setTrackDisposeListener(entry: any, listener?: any, ...args: any[]): any;
        setTrackCompleteListener(entry: any, listener?: any, ...args: any[]): any;
        setTrackEventListener(entry: any, listener?: any, ...args: any[]): any;
        getState(...args: any[]): any;
    }
    function TrackEntryListeners(...args: any[]): any;
    /** ************************************************************************* */
    const _atlasLoader: any;
    /** The event type of spine skeleton animation. It contains event types: START(0), END(1), COMPLETE(2), EVENT(3). */
    const ANIMATION_EVENT_TYPE: any;
    namespace TrackEntryListeners {
        function getListeners(...args: any[]): any;
    }
    namespace SkeletonAnimation {
        /** Creates a skeleton animation object.
         * @deprecated since v3.0, please use new sp.SkeletonAnimation(skeletonDataFile, atlasFile, scale) instead. */
        const createWithJsonFile: any;
    }
}
