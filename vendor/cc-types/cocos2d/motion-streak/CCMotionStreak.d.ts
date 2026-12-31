// Type declarations for src/cocos2d/motion-streak/CCMotionStreak.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** cc.MotionStreak manages a Ribbon based on it's motion in absolute space.                 <br/> */
    class MotionStreak {
        constructor(...args: any[]);
    }
    interface MotionStreak extends cc.Node {
        /** Texture used for the motion streak. */
        texture: cc.Texture2D;
        /** Indicate whether use fast mode. */
        fastMode: boolean;
        /** Indicate whether starting position initialized. */
        startingPositionInitialized: boolean;
        /** creates and initializes a motion streak with fade in seconds, minimum segments, stroke's width, color, texture filename or texture   <br/> */
        ctor(...args: any[]): any;
        /** Gets the texture. */
        getTexture(...args: any[]): cc.Texture2D;
        /** Set the texture. */
        setTexture(texture: cc.Texture2D, ...args: any[]): any;
        /** Gets the blend func. */
        getBlendFunc(...args: any[]): cc.BlendFunc;
        /** Set the blend func. */
        setBlendFunc(src: number, dst?: number, ...args: any[]): any;
        /** Gets opacity. */
        getOpacity(...args: any[]): any;
        /** Set opacity. */
        setOpacity(opacity?: any, ...args: any[]): any;
        /** set opacity modify RGB. */
        setOpacityModifyRGB(value?: any, ...args: any[]): any;
        /** Checking OpacityModifyRGB. */
        isOpacityModifyRGB(...args: any[]): any;
        /** Checking fast mode. */
        isFastMode(...args: any[]): any;
        /** set fast mode */
        setFastMode(fastMode: boolean, ...args: any[]): any;
        /** Checking starting position initialized. */
        isStartingPositionInitialized(...args: any[]): any;
        /** Set Starting Position Initialized. */
        setStartingPositionInitialized(startingPositionInitialized: boolean, ...args: any[]): any;
        /** Get stroke. */
        getStroke(...args: any[]): number;
        /** Set stroke. */
        setStroke(stroke: number, ...args: any[]): any;
        /** initializes a motion streak with fade in seconds, minimum segments, stroke's width, color and texture filename or texture */
        initWithFade(fade: number, minSeg?: number, stroke?: number, color?: number, texture?: any, ...args: any[]): boolean;
        /** color used for the tint */
        tintWithColor(color: cc.Color, ...args: any[]): any;
        /** Remove all living segments of the ribbon */
        reset(...args: any[]): any;
        /** Set the position. <br /> */
        setPosition(position: cc.Point | number, yValue?: number, ...args: any[]): any;
        /** Gets the position.x */
        getPositionX(...args: any[]): number;
        /** Set the position.x */
        setPositionX(x: number, ...args: any[]): any;
        /** Gets the position.y */
        getPositionY(...args: any[]): number;
        /** Set the position.y */
        setPositionY(y: number, ...args: any[]): any;
        /** <p>schedules the "update" method.                                                                           <br/> */
        update(delta: number, ...args: any[]): any;
    }
    namespace MotionStreak {
        /** Please use new cc.MotionStreak instead. <br />
         * @deprecated since v3.0 please use new cc.MotionStreak instead. */
        function create(fade: number, minSeg?: number, stroke?: number, color?: number, texture?: any, ...args: any[]): cc.MotionStreak;
    }
}
