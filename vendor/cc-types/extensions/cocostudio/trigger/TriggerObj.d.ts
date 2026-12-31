// Type declarations for src/extensions/cocostudio/trigger/TriggerObj.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccs {
    /** The base class of trigger condition. */
    class BaseTriggerCondition {
        constructor(...args: any[]);
    }
    interface BaseTriggerCondition {
        /** Construction of ccs.BaseTriggerCondition */
        ctor(...args: any[]): any;
        /** initializes a BaseTriggerCondition class. */
        init(...args: any[]): any;
        /** Detects trigger condition */
        detect(...args: any[]): any;
        /** Serialize a BaseTriggerCondition object. */
        serialize(jsonVal: any, ...args: any[]): any;
        /** Removes all condition */
        removeAll(...args: any[]): any;
    }
    /** The base class of trigger action */
    class BaseTriggerAction {
        constructor(...args: any[]);
    }
    interface BaseTriggerAction {
        /** Construction of ccs.BaseTriggerAction */
        ctor(...args: any[]): any;
        /** Initializes a BaseTriggerAction object. */
        init(...args: any[]): any;
        /** Sets the action to done. */
        done(...args: any[]): any;
        /** Serializes a ccs.BaseTriggerAction object. */
        serialize(jsonVal: any, ...args: any[]): any;
        /** Removes all actions. */
        removeAll(...args: any[]): any;
    }
    /** The trigger object of Cocostudio. */
    class TriggerObj {
        constructor(...args: any[]);
    }
    interface TriggerObj {
        /** Initializes a ccs.TriggerObj */
        init(...args: any[]): any;
        /** Detects trigger's conditions. */
        detect(...args: any[]): any;
        /** Sets trigger's actions to done. */
        done(...args: any[]): any;
        /** Removes all condition and actions from ccs.TriggerObj. */
        removeAll(...args: any[]): any;
        /** Serializes ccs.TriggerObj */
        serialize(jsonVal: any, ...args: any[]): any;
        /** Returns the id of ccs.TriggerObj. */
        getId(...args: any[]): any;
        /** Sets enable value. */
        setEnable(enable: boolean, ...args: any[]): any;
        /** Returns the events of ccs.TriggerObj. */
        getEvents(...args: any[]): null | any[];
        ctor(...args: any[]): any;
    }
    namespace TriggerObj {
        function create(...args: any[]): any;
    }
}
