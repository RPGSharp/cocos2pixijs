// Type declarations for src/cocos2d/core/CCScheduler.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** Light weight timer used by cc.Scheduler. */
    class Timer {
        constructor(...args: any[]);
    }
    interface Timer extends cc.Class {
        /** Constructor of cc.Timer. */
        ctor(...args: any[]): any;
        getInterval(...args: any[]): number;
        setInterval(interval: number, ...args: any[]): any;
        /** triggers the timer */
        update(dt: number, ...args: any[]): any;
        initWithCallback(scheduler: any, callback?: any, target?: any, seconds?: any, repeat?: any, delay?: any, key?: any, ...args: any[]): any;
        getCallback(...args: any[]): any;
        getKey(...args: any[]): any;
        trigger(...args: any[]): any;
        cancel(...args: any[]): any;
    }
    /** <p> */
    class Scheduler {
        constructor(...args: any[]);
    }
    interface Scheduler extends cc.Class {
        /** <p> */
        setTimeScale(timeScale: number, ...args: any[]): any;
        /** Returns time scale of scheduler */
        getTimeScale(...args: any[]): number;
        /** 'update' the scheduler. (You should NEVER call this method, unless you know what you are doing.) */
        update(dt: number, ...args: any[]): any;
        /** <p>
         * @deprecated since v3.4 please use .schedule */
        scheduleCallbackForTarget(target: cc.Class, callback_fn?: Function, interval?: number, repeat?: number, delay?: number, paused?: boolean, ...args: any[]): any;
        /** <p> */
        pauseAllTargets(...args: any[]): any;
        /** Pause all selectors from all targets with a minimum priority. <br/> */
        pauseAllTargetsWithMinPriority(minPriority: number, ...args: any[]): any;
        /** Resume selectors on a set of targets.<br/> */
        resumeTargets(targetsToResume: any[], ...args: any[]): any;
        /** <p> */
        pauseTarget(target: cc.Class, ...args: any[]): any;
        /** Resumes the target.<br/> */
        resumeTarget(target: cc.Class, ...args: any[]): any;
        /** Returns whether or not the target is paused */
        isTargetPaused(target: cc.Class, ...args: any[]): boolean;
        /** <p>
         * @deprecated since v3.4 please use .scheduleUpdate */
        scheduleUpdateForTarget(target: cc.Class, priority?: number, paused?: boolean, ...args: any[]): any;
        /** <p>
         * @deprecated since v3.4 please use .unschedule */
        unscheduleCallbackForTarget(target: cc.Class, callback?: Function, ...args: any[]): any;
        /** Unschedules the update callback function for a given target
         * @deprecated since v3.4 please use .unschedule */
        unscheduleUpdateForTarget(target: cc.Class, ...args: any[]): any;
        /** Unschedules all function callbacks for a given target. This also includes the "update" callback function.
         * @deprecated since v3.4 please use .unscheduleAll */
        unscheduleAllCallbacksForTarget(target: cc.Class, ...args: any[]): any;
        /** <p>
         * @deprecated since v3.4 please use .unscheduleAllWithMinPriority */
        unscheduleAllCallbacks(...args: any[]): any;
        /** <p>
         * @deprecated since v3.4 please use .unscheduleAllWithMinPriority */
        unscheduleAllCallbacksWithMinPriority(minPriority: number, ...args: any[]): any;
        ctor(...args: any[]): any;
        schedule(callback: any, target?: any, interval?: any, repeat?: any, delay?: any, paused?: any, key?: any, ...args: any[]): any;
        scheduleUpdate(target: any, priority?: any, paused?: any, ...args: any[]): any;
        unschedule(key: any, target?: any, ...args: any[]): any;
        unscheduleUpdate(target: any, ...args: any[]): any;
        unscheduleAllForTarget(target: any, ...args: any[]): any;
        unscheduleAll(...args: any[]): any;
        unscheduleAllWithMinPriority(minPriority: any, ...args: any[]): any;
        isScheduled(callback: any, target?: any, ...args: any[]): any;
    }
    namespace Scheduler {
        /** Priority level reserved for system services. */
        const PRIORITY_SYSTEM: number;
        /** Minimum priority level for user scheduling. */
        const PRIORITY_NON_SYSTEM: number;
    }
}
