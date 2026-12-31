// Type declarations for src/extensions/cocostudio/armature/display/CCDecorativeDisplay.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccs {
    /** Decorative a display node for Cocos Armature */
    class DecorativeDisplay {
        constructor(...args: any[]);
    }
    interface DecorativeDisplay {
        /** Initializes a ccs.DecorativeDisplay */
        init(...args: any[]): any;
        /** Sets display node to decorative */
        setDisplay(display: cc.Node, ...args: any[]): any;
        /** Returns the display node */
        getDisplay(...args: any[]): cc.Node;
        /** Sets collide detector */
        setColliderDetector(colliderDetector: ccs.ColliderDetector, ...args: any[]): any;
        /** Returns collide detector */
        getColliderDetector(...args: any[]): ccs.ColliderDetector;
        /** Sets display data */
        setDisplayData(displayData: ccs.DisplayData, ...args: any[]): any;
        /** Returns display data */
        getDisplayData(...args: any[]): ccs.DisplayData;
        ctor(...args: any[]): any;
        release(...args: any[]): any;
    }
    namespace DecorativeDisplay {
        /** Allocates and initializes a decorative display.
         * @deprecated since v3.1, please use new construction instead */
        function create(...args: any[]): ccs.DecorativeDisplay;
    }
}
