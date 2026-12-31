// Type declarations for src/cocos2d/core/event-manager/CCTouch.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** The touch event class */
    class Touch {
        constructor(x: number, y?: number, id?: number, ...args: any[]);
    }
    interface Touch extends cc.Class {
        /** Returns the current touch location in OpenGL coordinates */
        getLocation(...args: any[]): cc.Point;
        /** Returns X axis location value */
        getLocationX(...args: any[]): any;
        /** Returns Y axis location value */
        getLocationY(...args: any[]): any;
        /** Returns the previous touch location in OpenGL coordinates */
        getPreviousLocation(...args: any[]): cc.Point;
        /** Returns the start touch location in OpenGL coordinates */
        getStartLocation(...args: any[]): cc.Point;
        /** Returns the delta distance from the previous touche to the current one in screen coordinates */
        getDelta(...args: any[]): cc.Point;
        /** Returns the current touch location in screen coordinates */
        getLocationInView(...args: any[]): cc.Point;
        /** Returns the previous touch location in screen coordinates */
        getPreviousLocationInView(...args: any[]): cc.Point;
        /** Returns the start touch location in screen coordinates */
        getStartLocationInView(...args: any[]): cc.Point;
        /** Returns the id of cc.Touch */
        getID(...args: any[]): number;
        /** Returns the id of cc.Touch
         * @deprecated since v3.0, please use getID() instead */
        getId(...args: any[]): number;
        /** Sets information to touch */
        setTouchInfo(id: number, x?: number, y?: number, ...args: any[]): any;
        ctor(...args: any[]): any;
    }
}
