// Type declarations for src/cocos2d/core/platform/CCVisibleRect.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** cc.visibleRect is a singleton object which defines the actual visible rect of the current view, */
    class visibleRect {
        constructor(...args: any[]);
    }
    interface visibleRect {
        /** Top left coordinate of the screen related to the game scene */
        topLeft: cc.Point;
        /** Top right coordinate of the screen related to the game scene */
        topRight: cc.Point;
        /** Top center coordinate of the screen related to the game scene */
        top: cc.Point;
        /** Bottom left coordinate of the screen related to the game scene */
        bottomLeft: cc.Point;
        /** Bottom right coordinate of the screen related to the game scene */
        bottomRight: cc.Point;
        /** Bottom center coordinate of the screen related to the game scene */
        bottom: cc.Point;
        /** Center coordinate of the screen related to the game scene */
        center: cc.Point;
        /** Left center coordinate of the screen related to the game scene */
        left: cc.Point;
        /** Right center coordinate of the screen related to the game scene */
        right: cc.Point;
        /** Width of the screen */
        width: number;
        /** Height of the screen */
        height: number;
    }
}
