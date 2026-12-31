// Type declarations for src/cocos2d/progress-timer/CCActionProgressTimer.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** Progress to percentage */
    class ProgressTo {
        constructor(duration: number, percent?: number, ...args: any[]);
    }
    interface ProgressTo extends cc.ActionInterval {
        /** Creates a ProgressTo action with a duration and a percent */
        ctor(...args: any[]): any;
        /** Initializes with a duration and a percent */
        initWithDuration(duration?: any, percent?: any, ...args: any[]): any;
        /** return a new cc.ProgressTo, all the configuration is the same as the original */
        clone(...args: any[]): any;
        /** reverse hasn't been supported */
        reverse(...args: any[]): any;
        /** start with a target */
        startWithTarget(target: cc.Node, ...args: any[]): any;
        /** custom update */
        update(time: number, ...args: any[]): any;
    }
    /** Progress from a percentage to another percentage */
    class ProgressFromTo {
        constructor(duration: number, fromPercentage?: number, toPercentage?: number, ...args: any[]);
    }
    interface ProgressFromTo extends cc.ActionInterval {
        /** Creates and initializes the action with a duration, a "from" percentage and a "to" percentage */
        ctor(...args: any[]): any;
        /** Initializes the action with a duration, a "from" percentage and a "to" percentage */
        initWithDuration(duration?: any, fromPercentage?: any, toPercentage?: any, ...args: any[]): any;
        /** return a new cc.ProgressTo, all the configuration is the same as the original */
        clone(...args: any[]): any;
        reverse(...args: any[]): any;
        /** start with a target */
        startWithTarget(target: cc.Node, ...args: any[]): any;
        update(time: number, ...args: any[]): any;
    }
    /** Creates and initializes with a duration and a percent */
    function progressTo(duration: number, percent?: number, ...args: any[]): cc.ProgressTo;
    /** Creates and initializes the action with a duration, a "from" percentage and a "to" percentage */
    function progressFromTo(duration: number, fromPercentage?: number, toPercentage?: number, ...args: any[]): cc.ProgressFromTo;
    namespace ProgressTo {
        /** Please use cc.progressTo instead
         * @deprecated since v3.0,please use cc.progressTo instead. */
        const create: any;
    }
    namespace ProgressFromTo {
        /** Creates and initializes the action with a duration, a "from" percentage and a "to" percentage
         * @deprecated since v3.0,please use cc.ProgressFromTo(duration, fromPercentage, toPercentage) instead. */
        const create: any;
    }
}
