// Type declarations for src/cocos2d/core/scenes/CCScene.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** <p>cc.Scene is a subclass of cc.Node that is used only as an abstract concept.</p> */
    class Scene {
        constructor(...args: any[]);
    }
    interface Scene extends cc.Node {
        /** Constructor of cc.Scene */
        _className: any;
        ctor(...args: any[]): any;
    }
    namespace Scene {
        /** creates a scene
         * @deprecated since v3.0,please use new cc.Scene() instead. */
        function create(...args: any[]): cc.Scene;
    }
}
