// Type declarations for src/extensions/cocostudio/components/CCComponent.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** The base class of component in CocoStudio */
    class Component {
        constructor(...args: any[]);
    }
    interface Component extends cc.Class {
        /** Construction of cc.Component */
        ctor(...args: any[]): any;
        /** Initializes a cc.Component. */
        init(...args: any[]): any;
        /** The callback when a component enter stage. */
        onEnter(...args: any[]): any;
        /** The callback when a component exit stage. */
        onExit(...args: any[]): any;
        /** The callback per every frame if it schedules update. */
        update(delta: any, ...args: any[]): any;
        /** Serialize a component object. */
        serialize(reader: any, ...args: any[]): any;
        /** Returns component whether is enabled. */
        isEnabled(...args: any[]): any;
        /** Sets component whether is enabled. */
        setEnabled(enable: any, ...args: any[]): any;
        /** Returns the name of cc.Component. */
        getName(...args: any[]): any;
        /** Sets the name to cc.Component. */
        setName(name: string, ...args: any[]): any;
        /** Sets the owner to cc.Component. */
        setOwner(owner: any, ...args: any[]): any;
        /** Returns the owner of cc.Component. */
        getOwner(...args: any[]): any;
    }
    namespace Component {
        /** Allocates and initializes a component.
         * @deprecated since v3.0, please use new construction instead. */
        function create(...args: any[]): cc.Component;
    }
}
