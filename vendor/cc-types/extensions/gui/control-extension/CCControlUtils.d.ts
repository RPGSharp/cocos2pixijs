// Type declarations for src/extensions/gui/control-extension/CCControlUtils.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** An RGBA color class, its value present as percent */
    class RGBA {
        constructor(r: number, g?: number, b?: number, a?: number, ...args: any[]);
    }
    interface RGBA {
        r: any;
        g: any;
        b: any;
        a: any;
    }
    function HSV(...args: any[]): any;
    namespace ControlUtils {
        function addSpriteToTargetWithPosAndAnchor(...args: any[]): any;
        function HSVfromRGB(...args: any[]): any;
        function RGBfromHSV(...args: any[]): any;
        function CCRectUnion(...args: any[]): any;
    }
}
