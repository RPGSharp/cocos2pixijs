// Type declarations for src/cocos2d/core/event-manager/CCEventExtension.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** The acceleration event */
    class EventAcceleration {
        constructor(...args: any[]);
    }
    interface EventAcceleration extends cc.Event {
        ctor(...args: any[]): any;
    }
    /** The keyboard event */
    class EventKeyboard {
        constructor(...args: any[]);
    }
    interface EventKeyboard extends cc.Event {
        ctor(...args: any[]): any;
    }
    class _EventListenerAcceleration {
        constructor(...args: any[]);
    }
    interface _EventListenerAcceleration extends cc.EventListener {
        ctor(...args: any[]): any;
        checkAvailable(...args: any[]): any;
        clone(...args: any[]): any;
    }
    class _EventListenerKeyboard {
        constructor(...args: any[]);
    }
    interface _EventListenerKeyboard extends cc.EventListener {
        ctor(...args: any[]): any;
        clone(...args: any[]): any;
        checkAvailable(...args: any[]): any;
    }
    namespace _EventListenerAcceleration {
        function create(...args: any[]): any;
        const LISTENER_ID: any;
    }
    namespace _EventListenerKeyboard {
        function create(...args: any[]): any;
        const LISTENER_ID: any;
    }
}
