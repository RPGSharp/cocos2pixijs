// Type declarations for src/cocos2d/core/CCActionManager.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    class HashElement {
        constructor(...args: any[]);
    }
    interface HashElement extends cc.Class {
        /** Constructor of cc.HashElement. */
        ctor(...args: any[]): any;
    }
    /** cc.ActionManager is a class that can manage actions.<br/> */
    class ActionManager {
        constructor(...args: any[]);
    }
    interface ActionManager extends cc.Class {
        /** Adds an action with a target. */
        addAction(action: cc.Action, target?: cc.Node, paused?: boolean, ...args: any[]): any;
        /** Removes all actions from all the targets. */
        removeAllActions(...args: any[]): any;
        /** Removes all actions from a certain target. <br/> */
        removeAllActionsFromTarget(target: any, forceDelete?: any, ...args: any[]): any;
        /** Removes an action given an action reference. */
        removeAction(action: cc.Action, ...args: any[]): any;
        /** Removes an action given its tag and the target */
        removeActionByTag(tag: number, target?: any, ...args: any[]): any;
        /** Gets an action given its tag an a target */
        getActionByTag(tag: number, target?: any, ...args: any[]): any;
        /** Returns the numbers of actions that are running in a certain target. <br/> */
        numberOfRunningActionsInTarget(target: any, ...args: any[]): number;
        /** Pauses the target: all running actions and newly added actions will be paused. */
        pauseTarget(target: any, ...args: any[]): any;
        /** Resumes the target. All queued actions will be resumed. */
        resumeTarget(target: any, ...args: any[]): any;
        /** Pauses all running actions, returning a list of targets whose actions were paused. */
        pauseAllRunningActions(...args: any[]): any[];
        /** Resume a set of targets (convenience function to reverse a pauseAllRunningActions call) */
        resumeTargets(targetsToResume: any[], ...args: any[]): any;
        /** purges the shared action manager. It releases the retained instance. <br/> */
        purgeSharedManager(...args: any[]): any;
        update(dt: number, ...args: any[]): any;
        ctor(...args: any[]): any;
    }
}
