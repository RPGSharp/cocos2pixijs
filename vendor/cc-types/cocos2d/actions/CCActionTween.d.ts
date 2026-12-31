// Type declarations for src/cocos2d/actions/CCActionTween.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    class ActionTweenDelegate {
        constructor(...args: any[]);
    }
    interface ActionTweenDelegate extends cc.Class {
        /** Update Tween Action. */
        updateTweenAction(value: any, key?: any, ...args: any[]): any;
    }
    /** cc.ActionTween */
    class ActionTween {
        constructor(duration: number, key?: string, from?: number, to?: number, ...args: any[]);
    }
    interface ActionTween extends cc.ActionInterval {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. <br /> */
        ctor(...args: any[]): any;
        /** initializes the action with the property name (key), and the from and to parameters. */
        initWithDuration(duration?: any, key?: any, from?: any, to?: any, ...args: any[]): any;
        /** Start this tween with target. */
        startWithTarget(target?: any, ...args: any[]): any;
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** returns a reversed action. */
        reverse(...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
    }
    /** Creates an initializes the action with the property name (key), and the from and to parameters. */
    function actionTween(duration: number, key?: string, from?: number, to?: number, ...args: any[]): cc.ActionTween;
    namespace ActionTween {
        /** Please use cc.actionTween instead.
         * @deprecated since v3.0 <br /> Please use cc.actionTween instead. */
        const create: any;
    }
}
