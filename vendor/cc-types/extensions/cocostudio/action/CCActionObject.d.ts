// Type declarations for src/extensions/cocostudio/action/CCActionObject.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccs {
    /** The Cocostudio's action object. */
    class ActionObject {
        constructor(...args: any[]);
    }
    interface ActionObject {
        /** Construction of ccs.ActionObject. */
        ctor(...args: any[]): any;
        /** Sets name to ccs.ActionObject */
        setName(name: any, ...args: any[]): any;
        /** Returns name fo ccs.ActionObject */
        getName(...args: any[]): any;
        /** Sets if the action will loop play. */
        setLoop(loop: any, ...args: any[]): any;
        /** Returns if the action will loop play. */
        getLoop(...args: any[]): any;
        /** Sets the time interval of frame. */
        setUnitTime(time: any, ...args: any[]): any;
        /** Returns the time interval of frame. */
        getUnitTime(...args: any[]): any;
        /** Returns the current time of frame. */
        getCurrentTime(...args: any[]): any;
        /** Sets the current time of frame. */
        setCurrentTime(time: number, ...args: any[]): any;
        /** Returns the total time of frame. */
        getTotalTime(...args: any[]): any;
        /** Returns if the action is playing. */
        isPlaying(...args: any[]): any;
        /** Init properties with a json dictionary */
        initWithDictionary(dic: any, root?: any, ...args: any[]): any;
        /** Adds a ActionNode to play the action. */
        addActionNode(node: ccs.ActionNode, ...args: any[]): any;
        /** Removes a ActionNode which play the action. */
        removeActionNode(node: ccs.ActionNode, ...args: any[]): any;
        /** Plays the action. */
        play(fun?: cc.CallFunc, ...args: any[]): any;
        /** Pauses the action. */
        pause(...args: any[]): any;
        /** Stop the action. */
        stop(...args: any[]): any;
        /** Updates frame by time. */
        updateToFrameByTime(time: any, ...args: any[]): any;
        /** scheduler update function */
        simulationActionUpdate(dt: number, ...args: any[]): any;
    }
}
