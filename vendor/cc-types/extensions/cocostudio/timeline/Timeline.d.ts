// Type declarations for src/extensions/cocostudio/timeline/Timeline.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccs {
    /** timeline object */
    class Timeline {
        constructor(...args: any[]);
    }
    interface Timeline {
        /** Get the frame list */
        getFrames(...args: any[]): ccs.Frame;
        /** push frame to frame list */
        addFrame(frame: ccs.Frame, ...args: any[]): any;
        /** insert the frame to frame list */
        insertFrame(frame: ccs.Frame, index?: number, ...args: any[]): any;
        /** remove frame */
        removeFrame(frame: ccs.Frame, ...args: any[]): any;
        /** Set the action tag */
        setActionTag(tag: number, ...args: any[]): any;
        /** Gets the action tag */
        getActionTag(...args: any[]): any;
        /** Set the node */
        setNode(node: cc.Node, ...args: any[]): any;
        /** Gets the node */
        getNode(...args: any[]): any;
        /** Set the action timeline */
        setActionTimeline(action: ccs.ActionTimeline, ...args: any[]): any;
        /** get the action timeline */
        getActionTimeline(...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): ccs.Timeline;
        ctor(...args: any[]): any;
    }
    namespace Timeline {
        /** Create the Timeline
         * @deprecated v3.0, please use new ccs.Timeline() instead. */
        function create(...args: any[]): ccs.Timeline;
    }
}
