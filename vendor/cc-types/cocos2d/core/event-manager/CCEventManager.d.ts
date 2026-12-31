// Type declarations for src/cocos2d/core/event-manager/CCEventManager.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** <p> */
    class eventManager {
        constructor(...args: any[]);
    }
    interface eventManager {
        /** Pauses all listeners which are associated the specified target. */
        pauseTarget(node: cc.Node, recursive?: boolean, ...args: any[]): any;
        /** Resumes all listeners which are associated the specified target. */
        resumeTarget(node: cc.Node, recursive?: boolean, ...args: any[]): any;
        /** <p> */
        addListener(listener: any, nodeOrPriority?: cc.Node | number, ...args: any[]): cc.EventListener;
        /** Adds a Custom event listener. It will use a fixed priority of 1. */
        addCustomListener(eventName: any, callback?: Function, target?: any, ...args: any[]): cc.EventListener;
        /** Remove a listener */
        removeListener(listener: cc.EventListener, ...args: any[]): any;
        /** Removes all listeners with the same event listener type or removes all listeners of a node */
        removeListeners(listenerType: number | cc.Node, recursive?: boolean, ...args: any[]): any;
        /** Removes all custom listeners with the same event name */
        removeCustomListeners(customEventName: any, ...args: any[]): any;
        /** Removes all listeners */
        removeAllListeners(...args: any[]): any;
        /** Sets listener's priority with fixed value. */
        setPriority(listener: cc.EventListener, fixedPriority?: number, ...args: any[]): any;
        /** Whether to enable dispatching events */
        setEnabled(enabled: any, ...args: any[]): any;
        /** Checks whether dispatching events is enabled */
        isEnabled(...args: any[]): any;
        /** Dispatches the event, also removes all EventListeners marked for deletion from the event dispatcher list. */
        dispatchEvent(event: cc.Event, ...args: any[]): any;
        /** Dispatches a Custom Event with a event name an optional user data */
        dispatchCustomEvent(eventName: any, optionalUserData?: any, ...args: any[]): any;
        frameUpdateListeners(...args: any[]): any;
    }
    class _EventListenerVector {
        constructor(...args: any[]);
    }
    interface _EventListenerVector extends cc.Class {
        ctor(...args: any[]): any;
        size(...args: any[]): any;
        empty(...args: any[]): any;
        push(listener: any, ...args: any[]): any;
        clearSceneGraphListeners(...args: any[]): any;
        clearFixedListeners(...args: any[]): any;
        clear(...args: any[]): any;
        getFixedPriorityListeners(...args: any[]): any;
        getSceneGraphPriorityListeners(...args: any[]): any;
    }
}
