// Type declarations for src/extensions/cocostudio/components/CCComponentContainer.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** The component container for Cocostudio, it has some components. */
    class ComponentContainer {
        constructor(...args: any[]);
    }
    interface ComponentContainer extends cc.Class {
        /** Construction of cc.ComponentContainer */
        ctor(...args: any[]): any;
        /** Gets component by name. */
        getComponent(name: any, ...args: any[]): any;
        /** Adds a component to container */
        add(component: cc.Component, ...args: any[]): any;
        /** Removes component from container by name or component object. */
        remove(name: string | cc.Component, ...args: any[]): any;
        /** Removes all components of container. */
        removeAll(...args: any[]): any;
        /** Visit callback by director. it calls every frame. */
        visit(delta: number, ...args: any[]): any;
        /** Returns the container whether is empty. */
        isEmpty(...args: any[]): any;
    }
}
