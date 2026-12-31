// Type declarations for src/extensions/cocostudio/action/CCActionManager.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccs {
    /** Base singleton object for ccs.ActionManager. */
    class actionManager {
        constructor(...args: any[]);
    }
    interface actionManager {
        /** Init properties with json dictionary */
        initWithDictionary(jsonName: string, dic?: any, root?: any, ...args: any[]): any;
        /** Gets an actionObject with a name. */
        getActionByName(jsonName: string, actionName?: string, ...args: any[]): ccs.ActionObject;
        /** Play an Action with a name. */
        playActionByName(jsonName: string, actionName?: string, fun?: cc.CallFunc, ...args: any[]): any;
        /** Stop an Action with a name. */
        stopActionByName(jsonName: string, actionName?: string, ...args: any[]): any;
        /** Release all actions. */
        releaseActions(...args: any[]): any;
        /** Clear data: Release all actions. */
        clear(...args: any[]): any;
    }
}
