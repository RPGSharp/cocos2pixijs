// Type declarations for src/cocos2d/core/platform/CCInputManager.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** <p> */
    class inputManager {
        constructor(...args: any[]);
    }
    interface inputManager {
        handleTouchesBegin(touches: any[], ...args: any[]): any;
        handleTouchesMove(touches: any[], ...args: any[]): any;
        handleTouchesEnd(touches: any[], ...args: any[]): any;
        handleTouchesCancel(touches: any[], ...args: any[]): any;
        getSetOfTouchesEndOrCancel(touches: any[], ...args: any[]): any[];
        getHTMLElementPosition(element: HTMLElement, ...args: any[]): any;
        getPreTouch(touch: cc.Touch, ...args: any[]): cc.Touch;
        setPreTouch(touch: cc.Touch, ...args: any[]): any;
        getTouchByXY(tx: number, ty?: number, pos?: cc.Point, ...args: any[]): cc.Touch;
        getMouseEvent(location: cc.Point, pos?: cc.Point, eventType?: number, ...args: any[]): cc.EventMouse;
        getPointByEvent(event: Touch, pos?: cc.Point, ...args: any[]): cc.Point;
        getTouchesByEvent(event: Touch, pos?: cc.Point, ...args: any[]): any[];
        registerSystemEvent(element: HTMLElement, ...args: any[]): any;
        /** Register Accelerometer event */
        _registerAccelerometerEvent(...args: any[]): any;
        update(dt: number, ...args: any[]): any;
    }
    const UIInterfaceOrientationLandscapeLeft: any;
    const UIInterfaceOrientationLandscapeRight: any;
    const UIInterfaceOrientationPortraitUpsideDown: any;
    const UIInterfaceOrientationPortrait: any;
}
