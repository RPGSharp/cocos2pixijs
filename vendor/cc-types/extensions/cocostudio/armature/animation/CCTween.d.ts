// Type declarations for src/extensions/cocostudio/armature/animation/CCTween.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccs {
    /** The tween class for Armature. */
    class Tween {
        constructor(The: ccs.Bone, ...args: any[]);
    }
    interface Tween extends ccs.ProcessBase {
        /** The animation */
        animation: ccs.ArmatureAnimation;
        /** initializes a ccs.Tween with a CCBone */
        init(bone: ccs.Bone, ...args: any[]): boolean;
        /** Plays the tween. */
        play(movementBoneData?: any, durationTo?: any, durationTween?: any, loop?: any, tweenEasing?: any, ...args: any[]): any;
        /** Goes to specified frame and plays frame. */
        gotoAndPlay(frameIndex: number, ...args: any[]): any;
        /** Goes to specified frame and pauses frame. */
        gotoAndPause(frameIndex: number, ...args: any[]): any;
        /** update will call this handler, you can handle your logic here */
        updateHandler(...args: any[]): any;
        /** Calculate the between value of _from and _to, and give it to between frame data */
        setBetween(from: ccs.FrameData, to?: ccs.FrameData, limit?: boolean, ...args: any[]): any;
        /** Update display index and process the key frame event when arrived a key frame */
        arriveKeyFrame(keyFrameData: ccs.FrameData, ...args: any[]): any;
        /** According to the percent to calculate current CCFrameData with tween effect */
        tweenNodeTo(percent: number, node?: ccs.FrameData, ...args: any[]): ccs.FrameData;
        /** According to the percent to calculate current color with tween effect */
        tweenColorTo(percent: number, node?: ccs.FrameData, ...args: any[]): any;
        /** Calculate which frame arrived, and if current frame have event, then call the event listener */
        updateFrameData(currentPercent: number, ...args: any[]): number;
        /** Sets Armature animation to ccs.Tween. */
        setAnimation(animation: ccs.ArmatureAnimation, ...args: any[]): any;
        /** Returns Armature animation of ccs.Tween. */
        getAnimation(...args: any[]): ccs.ArmatureAnimation;
        /** Sets movement bone data to ccs.Tween. */
        setMovementBoneData(data: any, ...args: any[]): any;
        ctor(...args: any[]): any;
    }
    namespace Tween {
        /** Allocates and initializes a ArmatureAnimation.
         * @deprecated since v3.1, please use new construction instead */
        function create(bone: ccs.Bone, ...args: any[]): ccs.Tween;
    }
}
