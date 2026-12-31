// Type declarations for src/extensions/cocostudio/trigger/TriggerBase.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccs {
    /** Sends event by trigger manager. */
    function sendEvent(event: number, ...args: any[]): any;
    /** Registers a trigger class to objectFactory type map. */
    function registerTriggerClass(className: string, func?: Function, ...args: any[]): any;
}
