// Type declarations for src/extensions/cocostudio/components/CCComController.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccs {
    /** The controller component for Cocostudio. */
    class ComController {
        constructor(...args: any[]);
    }
    interface ComController {
        /** Construction of ccs.ComController. */
        ctor(...args: any[]): any;
        /** The callback calls when controller component enter stage. */
        onEnter(...args: any[]): any;
        /** Returns controller component whether is enabled */
        isEnabled(...args: any[]): boolean;
        /** Sets controller component whether is enabled */
        setEnabled(bool: boolean, ...args: any[]): any;
    }
    namespace ComController {
        /** Allocates and initializes a ComController.
         * @deprecated since v3.0, please use new construction instead. */
        function create(...args: any[]): ccs.ComController;
    }
}
