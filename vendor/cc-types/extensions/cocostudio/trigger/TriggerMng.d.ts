// Type declarations for src/extensions/cocostudio/trigger/TriggerMng.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccs {
    /** The trigger manager of Cocostudio */
    class triggerManager {
        constructor(...args: any[]);
    }
    interface triggerManager {
        /** Parses the triggers. */
        parse(triggers: any[], ...args: any[]): any;
        /** Returns the event triggers by event id. */
        get(event: number, ...args: any[]): any[];
        /** Returns the trigger object by id */
        getTriggerObj(id: number, ...args: any[]): ccs.TriggerObj;
        /** Adds event and trigger object to trigger manager. */
        add(event: any, triggerObj?: any, ...args: any[]): any;
        /** Removes all event triggers from manager. */
        removeAll(...args: any[]): any;
        /** Removes event object from trigger manager. */
        remove(event: any, Obj?: any, ...args: any[]): boolean;
        /** Removes trigger object from manager */
        removeTriggerObj(id: number, ...args: any[]): any;
        /** Returns the event triggers whether is empty. */
        isEmpty(...args: any[]): any;
        /** Adds an armature movement callback to manager. */
        addArmatureMovementCallBack(armature: ccs.Armature, callFunc?: Function, target?: any, ...args: any[]): any;
        /** Removes armature movement callback from manager. */
        removeArmatureMovementCallBack(armature: ccs.Armature, target?: any, callFunc?: Function, ...args: any[]): any;
        /** Removes an armature's all movement callbacks. */
        removeArmatureAllMovementCallBack(armature: ccs.Armature, ...args: any[]): any;
        /** Removes all armature movement callbacks from ccs.triggerManager. */
        removeAllArmatureMovementCallBack(...args: any[]): any;
        /** Returns the version of ccs.triggerManager */
        version(...args: any[]): any;
    }
    /** The armature movement dispatcher for trigger manager. */
    class ArmatureMovementDispatcher {
        constructor(...args: any[]);
    }
    interface ArmatureMovementDispatcher {
        /** Constructor of ArmatureMovementDispatcher. */
        ctor(...args: any[]): any;
        /** Calls armature movement events. */
        animationEvent(armature: ccs.Armature, movementType?: number, movementID?: string, ...args: any[]): any;
        /** Adds animation event callback to event animation list */
        addAnimationEventCallBack(callFunc: Function, target?: any, ...args: any[]): any;
        /** Removes animation event callback from trigger manager. */
        removeAnimationEventCallBack(callFunc: Function, target?: any, ...args: any[]): any;
    }
}
