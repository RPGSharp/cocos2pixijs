// Type declarations for src/extensions/cocostudio/timeline/ActionTimeline.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccs {
    /** ActionTimelineData */
    class ActionTimelineData {
        constructor(...args: any[]);
    }
    interface ActionTimelineData {
        /** Set the action tag. */
        setActionTag(actionTag: any, ...args: any[]): any;
        /** Gets the action tag. */
        getActionTag(...args: any[]): any;
        ctor(...args: any[]): any;
    }
    /** ActionTimeline */
    class ActionTimeline {
        constructor(...args: any[]);
    }
    interface ActionTimeline extends cc.Action {
        /** Goto the specified frame index, and start playing from this index. */
        gotoFrameAndPlay(startIndex: any, endIndex?: any, currentFrameIndex?: any, loop?: any, ...args: any[]): any;
        /** Goto the specified frame index, and pause at this index. */
        gotoFrameAndPause(startIndex: any, ...args: any[]): any;
        /** Pause the animation. */
        pause(...args: any[]): any;
        /** Resume the animation. */
        resume(...args: any[]): any;
        /** Whether or not Action is playing. */
        isPlaying(...args: any[]): any;
        /** Set the animation speed, this will speed up or slow down the speed. */
        setTimeSpeed(speed: any, ...args: any[]): any;
        /** Get current animation speed. */
        getTimeSpeed(...args: any[]): any;
        /** duration of the whole action */
        setDuration(duration: any, ...args: any[]): any;
        /** Get current animation duration. */
        getDuration(...args: any[]): any;
        /** Start frame index of this action */
        getStartFrame(...args: any[]): any;
        /** End frame of this action. */
        getEndFrame(...args: any[]): any;
        /** Set current frame index, this will cause action plays to this frame. */
        setCurrentFrame(frameIndex: any, ...args: any[]): any;
        /** Get current frame. */
        getCurrentFrame(...args: any[]): any;
        /** add Timeline to ActionTimeline */
        addTimeline(timeline: ccs.Timeline, ...args: any[]): any;
        /** remove Timeline to ActionTimeline */
        removeTimeline(timeline: ccs.Timeline, ...args: any[]): any;
        /** Gets the timeline list */
        getTimelines(...args: any[]): any;
        /** Set the Frame event */
        setFrameEventCallFunc(listener: Function, ...args: any[]): any;
        /** remove event */
        clearFrameEventCallFunc(...args: any[]): any;
        /** Clone this timeline */
        clone(...args: any[]): any;
        /** Reverse is not defined; */
        reverse(...args: any[]): null;
        /** Stepping of this time line. */
        step(delta?: any, ...args: any[]): any;
        /** start with node. */
        startWithTarget(target: cc.Node, ...args: any[]): any;
        /** Whether or not complete */
        isDone(...args: any[]): any;
        play(name: string, loop?: boolean, ...args: any[]): any;
        /** Add animationInfo */
        addAnimationInfo(info: any, ...args: any[]): any;
        /** Remove animationInfo */
        removeAnimationInfo(name: string, ...args: any[]): any;
        ctor(...args: any[]): any;
        init(...args: any[]): any;
        isAnimationInfoExists(name: any, ...args: any[]): any;
        getAnimationInfo(name: any, ...args: any[]): any;
        setLastFrameCallFunc(listener: any, ...args: any[]): any;
        clearLastFrameCallFunc(...args: any[]): any;
    }
    class ComExtensionData {
        constructor(...args: any[]);
    }
    interface ComExtensionData {
        ctor(...args: any[]): any;
        setActionTag(actionTag: any, ...args: any[]): any;
        getActionTag(...args: any[]): any;
        setCustomProperty(customProperty: any, ...args: any[]): any;
        getCustomProperty(...args: any[]): any;
    }
    function AnimationInfo(...args: any[]): any;
    namespace ActionTimelineData {
        /** Create new ActionTimelineData.
         * @deprecated v3.0, please use new ccs.ActionTimelineData() instead. */
        function create(...args: any[]): ccs.ActionTimelineData;
    }
    namespace ActionTimeline {
        /** create new ActionTimeline
         * @deprecated v3.0, please use new ccs.ActionTimeline() instead. */
        function create(...args: any[]): ccs.ActionTimeline;
    }
    namespace ComExtensionData {
        function create(...args: any[]): any;
    }
}
