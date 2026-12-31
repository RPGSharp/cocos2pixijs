// Type declarations for src/extensions/cocostudio/components/CCComRender.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccs {
    /** The render component for Cocostudio. */
    class ComRender {
        constructor(...args: any[]);
    }
    interface ComRender {
        /** Construction of ccs.ComRender */
        ctor(...args: any[]): any;
        /** The callback calls when a render component enter stage. */
        onEnter(...args: any[]): any;
        /** The callback calls when a render component exit stage. */
        onExit(...args: any[]): any;
        /** Returns a render node */
        getNode(...args: any[]): cc.Node;
        /** Sets a render node to component. */
        setNode(node: cc.Node, ...args: any[]): any;
    }
    namespace ComRender {
        /** allocates and initializes a ComRender.
         * @deprecated since v3.0, please use new construction instead. */
        function create(...args: any[]): ccs.ComRender;
    }
}
