// Type declarations for src/extensions/cocostudio/action/CCActionNode.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccs {
    /** The Cocostudio's action node, it contains action target, action frame list and current frame index.  it can be play action by calling playAciton. */
    class ActionNode {
        constructor(...args: any[]);
    }
    interface ActionNode {
        /** Construction of ccs.ActionNode */
        ctor(...args: any[]): any;
        /** Init properties with a json dictionary */
        initWithDictionary(dic: any, root?: any, ...args: any[]): any;
        /** Sets the time interval of frame. */
        setUnitTime(time: any, ...args: any[]): any;
        /** Returns the time interval of frame. */
        getUnitTime(...args: any[]): any;
        /** Sets tag to ccs.ActionNode */
        setActionTag(tag: number, ...args: any[]): any;
        /** Returns the tag of ccs.ActionNode */
        getActionTag(...args: any[]): any;
        /** Sets node which will run a action. */
        setObject(node: any, ...args: any[]): any;
        /** Returns node which will run a action. */
        getObject(...args: any[]): any;
        /** Returns the target node of ccs.ActionNode */
        getActionNode(...args: any[]): cc.Node;
        /** Inserts an ActionFrame to ccs.ActionNode. */
        insertFrame(index: any, frame?: ccs.ActionFrame, ...args: any[]): any;
        /** Pushes back an ActionFrame to ccs.ActionNode. */
        addFrame(frame: ccs.ActionFrame, ...args: any[]): any;
        /** Removes an ActionFrame from ccs.ActionNode. */
        deleteFrame(frame: ccs.ActionFrame, ...args: any[]): any;
        /** Removes all ActionFrames from ccs.ActionNode. */
        clearAllFrame(...args: any[]): any;
        /** Plays ccs.ActionNode's action. */
        playAction(fun: cc.CallFunc, ...args: any[]): any;
        /** Stops action. */
        stopAction(...args: any[]): any;
        /** Returns index of first ActionFrame. */
        getFirstFrameIndex(...args: any[]): any;
        /** Returns the index of last ccs.ActionFrame. */
        getLastFrameIndex(...args: any[]): any;
        /** Updates action states to some time. */
        updateActionToTimeLine(time: number, ...args: any[]): any;
        /** Returns if the action is done once time. */
        isActionDoneOnce(...args: any[]): boolean;
    }
}
