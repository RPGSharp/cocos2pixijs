// Type declarations for src/extensions/ccb-reader/CCBKeyframe.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** ************************************************************************* */
    class BuilderKeyframe {
        constructor(...args: any[]);
    }
    interface BuilderKeyframe {
        getValue(...args: any[]): any;
        setValue(value: any, ...args: any[]): any;
        getTime(...args: any[]): any;
        setTime(time: any, ...args: any[]): any;
        getEasingType(...args: any[]): any;
        setEasingType(easingType: any, ...args: any[]): any;
        getEasingOpt(...args: any[]): any;
        setEasingOpt(easingOpt: any, ...args: any[]): any;
    }
}
