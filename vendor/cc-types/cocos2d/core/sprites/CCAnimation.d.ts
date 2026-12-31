// Type declarations for src/cocos2d/core/sprites/CCAnimation.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** <p> */
    class AnimationFrame {
        constructor(...args: any[]);
    }
    interface AnimationFrame extends cc.Class {
        /** Create a new animation frame and copy all contents into it */
        clone(...args: any[]): cc.AnimationFrame;
        /** Create a new animation frame and copy all contents into it */
        copyWithZone(pZone: any, ...args: any[]): cc.AnimationFrame;
        /** Create a new animation frame and copy all contents into it */
        copy(pZone: any, ...args: any[]): cc.AnimationFrame;
        /** initializes the animation frame with a spriteframe, number of delay units and a notification user info */
        initWithSpriteFrame(spriteFrame: cc.SpriteFrame, delayUnits?: number, userInfo?: any, ...args: any[]): any;
        /** Returns sprite frame to be used */
        getSpriteFrame(...args: any[]): cc.SpriteFrame;
        /** Sets sprite frame to be used */
        setSpriteFrame(spriteFrame: cc.SpriteFrame, ...args: any[]): any;
        /** Returns how many units of time the frame takes getter */
        getDelayUnits(...args: any[]): number;
        /** Sets how many units of time the frame takes setter */
        setDelayUnits(delayUnits: any, ...args: any[]): any;
        /** Returns the user custom information */
        getUserInfo(...args: any[]): any;
        /** Sets the user custom information */
        setUserInfo(userInfo: any, ...args: any[]): any;
        ctor(...args: any[]): any;
    }
    /** <p> */
    class Animation {
        constructor(frames: any[], delay?: number, loops?: number, ...args: any[]);
    }
    interface Animation extends cc.Class {
        /** Returns the array of animation frames */
        getFrames(...args: any[]): any[];
        /** Sets array of animation frames */
        setFrames(frames: any[], ...args: any[]): any;
        /** Adds a frame to a cc.Animation, the frame will be added with one "delay unit". */
        addSpriteFrame(frame: cc.SpriteFrame, ...args: any[]): any;
        /** Adds a frame with an image filename. Internally it will create a cc.SpriteFrame and it will add it. The frame will be added with one "delay unit". */
        addSpriteFrameWithFile(fileName: string, ...args: any[]): any;
        /** Adds a frame with a texture and a rect. Internally it will create a cc.SpriteFrame and it will add it. The frame will be added with one "delay unit". */
        addSpriteFrameWithTexture(texture: cc.Texture2D, rect?: cc.Rect, ...args: any[]): any;
        /** Initializes a cc.Animation with cc.AnimationFrame, do not call this method yourself, please pass parameters to constructor to initialize. */
        initWithAnimationFrames(arrayOfAnimationFrames: any[], delayPerUnit?: number, loops?: number, ...args: any[]): any;
        /** Clone the current animation */
        clone(...args: any[]): cc.Animation;
        /** Clone the current animation */
        copyWithZone(pZone: any, ...args: any[]): cc.Animation;
        /** Clone the current animation */
        copy(pZone: any, ...args: any[]): cc.Animation;
        /** Returns how many times the animation is going to loop. 0 means animation is not animated. 1, animation is executed one time, ... */
        getLoops(...args: any[]): number;
        /** Sets how many times the animation is going to loop. 0 means animation is not animated. 1, animation is executed one time, ... */
        setLoops(value: number, ...args: any[]): any;
        /** Sets whether or not it shall restore the original frame when the animation finishes */
        setRestoreOriginalFrame(restOrigFrame: boolean, ...args: any[]): any;
        /** Returns whether or not it shall restore the original frame when the animation finishes */
        getRestoreOriginalFrame(...args: any[]): boolean;
        /** Returns duration in seconds of the whole animation. It is the result of totalDelayUnits * delayPerUnit */
        getDuration(...args: any[]): number;
        /** Returns delay in seconds of the "delay unit" */
        getDelayPerUnit(...args: any[]): number;
        /** Sets delay in seconds of the "delay unit" */
        setDelayPerUnit(delayPerUnit: number, ...args: any[]): any;
        /** Returns total delay units of the cc.Animation. */
        getTotalDelayUnits(...args: any[]): number;
        /** Initializes a cc.Animation with frames and a delay between frames, do not call this method yourself, please pass parameters to constructor to initialize. */
        initWithSpriteFrames(frames: any[], delay?: number, loops?: number, ...args: any[]): any;
        ctor(...args: any[]): any;
    }
    namespace AnimationFrame {
        /** Creates an animation frame.
         * @deprecated since v3.0, please use the new construction instead */
        function create(spriteFrame: cc.SpriteFrame, delayUnits?: number, userInfo?: any, ...args: any[]): any;
    }
    namespace Animation {
        /** Creates an animation.
         * @deprecated since v3.0, please use new construction instead */
        function create(frames: any[], delay?: number, loops?: number, ...args: any[]): cc.Animation;
        /** @deprecated since v3.0, please use new construction instead */
        const createWithAnimationFrames: Function;
    }
}
