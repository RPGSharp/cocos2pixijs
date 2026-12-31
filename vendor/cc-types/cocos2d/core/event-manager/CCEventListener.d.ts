// Type declarations for src/cocos2d/core/event-manager/CCEventListener.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** <p> */
    class EventListener {
        constructor(...args: any[]);
    }
    interface EventListener extends cc.Class {
        /** Initializes event with type and callback function */
        ctor(...args: any[]): any;
        /** Checks whether the listener is available. */
        checkAvailable(...args: any[]): any;
        /** Clones the listener, its subclasses have to override this method. */
        clone(...args: any[]): cc.EventListener;
        /** Enables or disables the listener */
        setEnabled(enabled: any, ...args: any[]): any;
        /** Checks whether the listener is enabled */
        isEnabled(...args: any[]): any;
    }
    class _EventListenerCustom {
        constructor(...args: any[]);
    }
    interface _EventListenerCustom extends cc.EventListener {
        ctor(...args: any[]): any;
        checkAvailable(...args: any[]): any;
        clone(...args: any[]): any;
    }
    class _EventListenerMouse {
        constructor(...args: any[]);
    }
    interface _EventListenerMouse extends cc.EventListener {
        ctor(...args: any[]): any;
        clone(...args: any[]): any;
        checkAvailable(...args: any[]): any;
    }
    class _EventListenerTouchOneByOne {
        constructor(...args: any[]);
    }
    interface _EventListenerTouchOneByOne extends cc.EventListener {
        ctor(...args: any[]): any;
        setSwallowTouches(needSwallow: any, ...args: any[]): any;
        isSwallowTouches(...args: any[]): any;
        clone(...args: any[]): any;
        checkAvailable(...args: any[]): any;
    }
    class _EventListenerTouchAllAtOnce {
        constructor(...args: any[]);
    }
    interface _EventListenerTouchAllAtOnce extends cc.EventListener {
        ctor(...args: any[]): any;
        clone(...args: any[]): any;
        checkAvailable(...args: any[]): any;
    }
    class _EventListenerFocus {
        constructor(...args: any[]);
    }
    interface _EventListenerFocus extends cc.EventListener {
        clone(...args: any[]): any;
        checkAvailable(...args: any[]): any;
        ctor(...args: any[]): any;
    }
    namespace EventListener {
        /** Create a EventListener object by json object */
        function create(argObj: any, ...args: any[]): cc.EventListener;
        /** The type code of unknown event listener. */
        const UNKNOWN: any;
        /** The type code of one by one touch event listener. */
        const TOUCH_ONE_BY_ONE: any;
        /** The type code of all at once touch event listener. */
        const TOUCH_ALL_AT_ONCE: any;
        /** The type code of keyboard event listener. */
        const KEYBOARD: any;
        /** The type code of mouse event listener. */
        const MOUSE: any;
        /** The type code of acceleration event listener. */
        const ACCELERATION: any;
        /** The type code of Focus change event listener. */
        const FOCUS: any;
        /** The type code of custom event listener. */
        const CUSTOM: any;
    }
    namespace _EventListenerCustom {
        function create(...args: any[]): any;
    }
    namespace _EventListenerMouse {
        function create(...args: any[]): any;
        const LISTENER_ID: any;
    }
    namespace _EventListenerTouchOneByOne {
        function create(...args: any[]): any;
        const LISTENER_ID: any;
    }
    namespace _EventListenerTouchAllAtOnce {
        function create(...args: any[]): any;
        const LISTENER_ID: any;
    }
    namespace _EventListenerFocus {
        const LISTENER_ID: any;
    }
}
