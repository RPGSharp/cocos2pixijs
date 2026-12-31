// Type declarations for src/cocos2d/progress-timer/CCProgressTimer.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** cc.Progresstimer is a subclass of cc.Node.   <br/> */
    class ProgressTimer {
        constructor(...args: any[]);
    }
    interface ProgressTimer extends cc.Node {
        /** <p>- Midpoint is used to modify the progress start position.<br/> */
        midPoint: cc.Point;
        /** This allows the bar type to move the component at a specific rate. */
        barChangeRate: cc.Point;
        /** Type of the progress timer: cc.ProgressTimer.TYPE_RADIAL|cc.ProgressTimer.TYPE_BAR. */
        type: any;
        /** Percentage to change progress, from 0 to 100. */
        percentage: number;
        /** The sprite to show the progress percentage. */
        sprite: cc.Sprite;
        /** Indicate whether the direction is reversed. */
        reverseDir: boolean;
        /** constructor of cc.cc.ProgressTimer */
        ctor(...args: any[]): any;
        /** Midpoint is used to modify the progress start position. */
        getMidpoint(...args: any[]): any;
        /** Midpoint setter */
        setMidpoint(mpoint: cc.Point, ...args: any[]): any;
        /** This allows the bar type to move the component at a specific rate */
        getBarChangeRate(...args: any[]): any;
        setBarChangeRate(barChangeRate: cc.Point, ...args: any[]): any;
        /** Change the percentage to change progress */
        getType(...args: any[]): any;
        /** Percentages are from 0 to 100 */
        getPercentage(...args: any[]): number;
        /** The image to show the progress percentage, retain */
        getSprite(...args: any[]): cc.Sprite;
        /** from 0-100 */
        setPercentage(percentage: number, ...args: any[]): any;
        /** return if reverse direction */
        isReverseDirection(...args: any[]): any;
        /** set color of sprite */
        setColor(color: cc.Color, ...args: any[]): any;
        /** set opacity of sprite */
        setOpacity(opacity: number, ...args: any[]): any;
        /** return color of sprite */
        getColor(...args: any[]): cc.Color;
        /** return Opacity of sprite */
        getOpacity(...args: any[]): any;
        /** set reverse cc.ProgressTimer */
        setReverseProgress(reverse: boolean, ...args: any[]): any;
        /** set sprite for cc.ProgressTimer */
        setSprite(sprite: cc.Sprite, ...args: any[]): any;
        /** set Progress type of cc.ProgressTimer */
        setType(type: any, ...args: any[]): any;
        /** Reverse Progress setter */
        setReverseDirection(reverse: boolean, ...args: any[]): any;
        /** Initializes a progress timer with the sprite as the shape the timer goes through */
        initWithSprite(sprite: cc.Sprite, ...args: any[]): boolean;
        onEnter(...args: any[]): any;
        cleanup(...args: any[]): any;
    }
    namespace ProgressTimer {
        /** create a progress timer object with image file name that renders the inner sprite according to the percentage
         * @deprecated since v3.0,please use new cc.ProgressTimer(sprite) instead. */
        function create(sprite: cc.Sprite, ...args: any[]): cc.ProgressTimer;
        const TEXTURE_COORDS_COUNT: number;
        const TEXTURE_COORDS: number;
        /** Radial Counter-Clockwise */
        const TYPE_RADIAL: number;
        /** Bar */
        const TYPE_BAR: number;
    }
}
