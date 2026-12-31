// Type declarations for src/cocos2d/core/event-manager/CCEvent.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** Base class of all kinds of events. */
    class Event {
        constructor(...args: any[]);
    }
    interface Event extends cc.Class {
        /** Gets the event type */
        getType(...args: any[]): number;
        /** Stops propagation for current event */
        stopPropagation(...args: any[]): any;
        /** Checks whether the event has been stopped */
        isStopped(...args: any[]): any;
        /** <p> */
        getCurrentTarget(...args: any[]): cc.Node;
        ctor(...args: any[]): any;
    }
    /** The Custom event */
    class EventCustom {
        constructor(...args: any[]);
    }
    interface EventCustom extends cc.Event {
        /** Sets user data */
        setUserData(data: any, ...args: any[]): any;
        /** Gets user data */
        getUserData(...args: any[]): any;
        /** Gets event name */
        getEventName(...args: any[]): string;
        ctor(...args: any[]): any;
    }
    /** The mouse event */
    class EventMouse {
        constructor(...args: any[]);
    }
    interface EventMouse extends cc.Event {
        /** Sets scroll data */
        setScrollData(scrollX: any, scrollY?: any, ...args: any[]): any;
        /** Returns the x axis scroll value */
        getScrollX(...args: any[]): any;
        /** Returns the y axis scroll value */
        getScrollY(...args: any[]): any;
        /** Sets cursor location */
        setLocation(x: any, y?: any, ...args: any[]): any;
        /** Returns cursor location */
        getLocation(...args: any[]): cc.Point;
        /** Returns the current cursor location in screen coordinates */
        getLocationInView(...args: any[]): cc.Point;
        /** Returns the delta distance from the previous location to current location */
        getDelta(...args: any[]): cc.Point;
        /** Returns the X axis delta distance from the previous location to current location */
        getDeltaX(...args: any[]): number;
        /** Returns the Y axis delta distance from the previous location to current location */
        getDeltaY(...args: any[]): number;
        /** Sets mouse button */
        setButton(button: any, ...args: any[]): any;
        /** Returns mouse button */
        getButton(...args: any[]): any;
        /** Returns location X axis data */
        getLocationX(...args: any[]): any;
        /** Returns location Y axis data */
        getLocationY(...args: any[]): any;
        ctor(...args: any[]): any;
    }
    /** The touch event */
    class EventTouch {
        constructor(...args: any[]);
    }
    interface EventTouch extends cc.Event {
        /** Returns event code */
        getEventCode(...args: any[]): any;
        /** Returns touches of event */
        getTouches(...args: any[]): any[];
        /** Constructor function. */
        ctor(...args: any[]): any;
    }
    /** Focus change event for UI widget */
    class EventFocus {
        constructor(...args: any[]);
    }
    interface EventFocus extends cc.Event {
        ctor(...args: any[]): any;
    }
    namespace Event {
        /** The type code of Touch event. */
        const TOUCH: any;
        /** The type code of Keyboard event. */
        const KEYBOARD: any;
        /** The type code of Acceleration event. */
        const ACCELERATION: any;
        /** The type code of Mouse event. */
        const MOUSE: any;
        /** The type code of UI focus event. */
        const FOCUS: any;
        /** The type code of Custom event. */
        const CUSTOM: any;
    }
    namespace EventMouse {
        /** The none event code of  mouse event. */
        const NONE: any;
        /** The event type code of mouse down event. */
        const DOWN: any;
        /** The event type code of mouse up event. */
        const UP: any;
        /** The event type code of mouse move event. */
        const MOVE: any;
        /** The event type code of mouse scroll event. */
        const SCROLL: any;
        /** The tag of Mouse left button */
        const BUTTON_LEFT: number;
        /** The tag of Mouse right button  (The right button number is 2 on browser) */
        const BUTTON_RIGHT: number;
        /** The tag of Mouse middle button  (The right button number is 1 on browser) */
        const BUTTON_MIDDLE: number;
        /** The tag of Mouse button 4 */
        const BUTTON_4: number;
        /** The tag of Mouse button 5 */
        const BUTTON_5: number;
        /** The tag of Mouse button 6 */
        const BUTTON_6: number;
        /** The tag of Mouse button 7 */
        const BUTTON_7: number;
        /** The tag of Mouse button 8 */
        const BUTTON_8: number;
    }
    namespace EventTouch {
        /** The maximum touch numbers */
        const MAX_TOUCHES: number;
        const EventCode: any;
    }
}
