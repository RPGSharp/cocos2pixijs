// Type declarations for src/extensions/cocostudio/armature/animation/CCArmatureAnimation.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccs {
    /** The animation event class, it has the callback, target and arguments.
     * @deprecated true */
    class AnimationEvent {
        constructor(...args: any[]);
    }
    interface AnimationEvent {
        /** Constructor of ccs.AnimationEvent */
        ctor(...args: any[]): any;
        call(...args: any[]): any;
        setArguments(args: any, ...args_: any[]): any;
    }
    /** The movement event class for Armature. */
    class MovementEvent {
        constructor(...args: any[]);
    }
    interface MovementEvent {
        /** The armature reference of movement event. */
        armature: ccs.Armature;
        /** The type of movement. */
        movementType: number;
        /** The ID of movement. */
        movementID: string;
    }
    /** The frame event class for Armature. */
    class FrameEvent {
        constructor(...args: any[]);
    }
    interface FrameEvent {
        /** The bone reference of frame event. */
        bone: ccs.Bone;
        /** The name of frame event. */
        frameEventName: string;
        /** The index of origin frame. */
        originFrameIndex: number;
        /** The index of current frame. */
        currentFrameIndex: number;
    }
    /** The Animation class for Armature, it plays armature animation, and controls speed scale and manages animation frame. */
    class ArmatureAnimation {
        constructor(armature?: ccs.Armature, ...args: any[]);
    }
    interface ArmatureAnimation extends ccs.ProcessBase {
        /** Animation data */
        animationData: ccs.AnimationData;
        /** User custom object */
        userObject: any;
        /** Indicate whether the frame event is ignored */
        ignoreFrameEvent: boolean;
        /** Animation play speed scale */
        speedScale: number;
        /** Animation play speed scale */
        animationScale: number;
        /** Initializes with an armature object */
        init(armature: ccs.Armature, ...args: any[]): boolean;
        /** Pauses armature animation. */
        pause(...args: any[]): any;
        /** Resumes armature animation. */
        resume(...args: any[]): any;
        /** Stops armature animation. */
        stop(...args: any[]): any;
        /** Sets animation play speed scale.
         * @deprecated since v3.0, please use setSpeedScale instead. */
        setAnimationScale(animationScale: number, ...args: any[]): any;
        /** Returns animation play speed scale.
         * @deprecated since v3.0, please use getSpeedScale instead. */
        getAnimationScale(...args: any[]): number;
        /** Sets animation play speed scale. */
        setSpeedScale(speedScale: number, ...args: any[]): any;
        /** Returns animation play speed scale. */
        getSpeedScale(...args: any[]): number;
        /** play animation by animation name. */
        play(animationName?: any, durationTo?: any, loop?: any, ...args: any[]): any;
        /** Plays animation with index, the other param is the same to play.
         * @deprecated since v3.0, please use playWithIndex instead. */
        playByIndex(animationIndex: number, durationTo?: number, durationTween?: number, loop?: number, tweenEasing?: number, ...args: any[]): any;
        /** Plays animation with index, the other param is the same to play. */
        playWithIndex(animationIndex: number | any[], durationTo?: number, loop?: number, ...args: any[]): any;
        /** Plays animation with names */
        playWithNames(movementNames: any[], durationTo?: number, loop?: boolean, ...args: any[]): any;
        /** Plays animation by indexes */
        playWithIndexes(movementIndexes: any[], durationTo?: number, loop?: boolean, ...args: any[]): any;
        /** <p> */
        gotoAndPlay(frameIndex: number, ...args: any[]): any;
        /** Goes to specified frame and pauses current movement. */
        gotoAndPause(frameIndex: number, ...args: any[]): any;
        /** Returns the length of armature's movements */
        getMovementCount(...args: any[]): number;
        /** Updates the state of ccs.Tween list, calls frame event's callback and calls movement event's callback. */
        update(dt: number, ...args: any[]): any;
        /** Updates will call this handler, you can handle your logic here */
        updateHandler(...args: any[]): any;
        /** Returns the Id of current movement */
        getCurrentMovementID(...args: any[]): string;
        /** Sets movement event callback to animation. */
        setMovementEventCallFunc(callFunc: Function, target?: any, ...args: any[]): any;
        /** Sets frame event callback to animation. */
        setFrameEventCallFunc(callFunc: Function, target?: any, ...args: any[]): any;
        /** Sets user object to animation. */
        setUserObject(userObject: any, ...args: any[]): any;
        /** Emits a frame event */
        frameEvent(bone: ccs.Bone, frameEventName?: string, originFrameIndex?: number, currentFrameIndex?: number, ...args: any[]): any;
        /** Emits a movement event */
        movementEvent(armature: ccs.Armature, movementType?: number, movementID?: string, ...args: any[]): any;
        /** Updates movement list. */
        updateMovementList(...args: any[]): any;
        /** Sets animation data to animation. */
        setAnimationData(data: ccs.AnimationData, ...args: any[]): any;
        /** Returns animation data of animation. */
        getAnimationData(...args: any[]): ccs.AnimationData;
        /** Returns the user object of animation. */
        getUserObject(...args: any[]): any;
        /** Determines if the frame event is ignored */
        isIgnoreFrameEvent(...args: any[]): any;
        ctor(...args: any[]): any;
    }
    /** movement event type enum */
    const MovementEventType: any;
    namespace ArmatureAnimation {
        /** Allocates and initializes a ArmatureAnimation.
         * @deprecated since v3.1, please use new construction instead */
        function create(...args: any[]): ccs.ArmatureAnimation;
    }
}
