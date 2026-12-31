// Type declarations for src/extensions/cocostudio/armature/animation/CCProcessBase.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccs {
    /** The Base Process class for Cocostudio. */
    class ProcessBase {
        constructor(...args: any[]);
    }
    interface ProcessBase {
        /** <@readonly> The current frame's index */
        currentFrameIndex: number;
        /** <@readonly> Indicate whether the process is paused */
        paused: boolean;
        /** <@readonly> Indicate whether the process is done */
        completed: boolean;
        /** <@readonly> The current percentage of the process */
        currentPercent: number;
        /** <@readonly> The duration */
        rawDuration: number;
        /** <@readonly> The number of loop */
        loop: number;
        /** <@readonly> The tween easing */
        tweenEasing: number;
        /** The animation internal */
        animationInterval: number;
        /** The process scale */
        processScale: number;
        /** <@readonly> Indicate whether the process is playing */
        playing: boolean;
        /** Constructor of ccs.ProcessBase */
        ctor(...args: any[]): any;
        /** Pauses the Process */
        pause(...args: any[]): any;
        /** Resumes the Process */
        resume(...args: any[]): any;
        /** Stops the Process */
        stop(...args: any[]): any;
        /** Plays animation by animation name. */
        play(durationTo: number, durationTween?: number, loop?: number, tweenEasing?: number, ...args: any[]): any;
        /** Update process' state. */
        update(dt: number, ...args: any[]): any;
        /** Goes to specified frame by frameIndex. */
        gotoFrame(frameIndex: number, ...args: any[]): any;
        /** Returns the index of current frame. */
        getCurrentFrameIndex(...args: any[]): number;
        /** Updates will call this handler, you can handle your logic here */
        updateHandler(...args: any[]): any;
        /** Returns whether the animation is pause */
        isPause(...args: any[]): any;
        /** Returns whether the animation is complete */
        isComplete(...args: any[]): any;
        /** Returns current percent of ccs.ProcessBase */
        getCurrentPercent(...args: any[]): any;
        /** Returns the raw duration of ccs.ProcessBase */
        getRawDuration(...args: any[]): any;
        /** Returns loop type of ccs.ProcessBase */
        getLoop(...args: any[]): any;
        /** Returns tween easing of ccs.ProcessBase */
        getTweenEasing(...args: any[]): any;
        /** Returns animation interval of ccs.ProcessBase */
        getAnimationInternal(...args: any[]): any;
        /** Sets animation interval to ccs.ProcessBase. */
        setAnimationInternal(animationInternal: any, ...args: any[]): any;
        /** Returns process scale */
        getProcessScale(...args: any[]): any;
        /** Sets process scale */
        setProcessScale(processScale: any, ...args: any[]): any;
        /** Returns whether the animation is playing */
        isPlaying(...args: any[]): any;
    }
    /** The animation just have one frame */
    const ANIMATION_TYPE_SINGLE_FRAME: any;
    /** The animation isn't loop */
    const ANIMATION_TYPE_NO_LOOP: any;
    /** The animation to loop from front */
    const ANIMATION_TYPE_TO_LOOP_FRONT: any;
    /** The animation to loop from back */
    const ANIMATION_TYPE_TO_LOOP_BACK: any;
    /** The animation loop from front */
    const ANIMATION_TYPE_LOOP_FRONT: any;
    /** The animation loop from back */
    const ANIMATION_TYPE_LOOP_BACK: any;
    /** The animation max */
    const ANIMATION_TYPE_MAX: any;
}
