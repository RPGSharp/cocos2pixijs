// Type declarations for src/extensions/ccb-reader/CCBValue.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    class BuilderValue {
        constructor(...args: any[]);
    }
    interface BuilderValue extends cc.Class {
        getIntValue(...args: any[]): any;
        getFloatValue(...args: any[]): any;
        getBoolValue(...args: any[]): any;
        getByteValue(...args: any[]): any;
        getPointer(...args: any[]): any;
        getValue(...args: any[]): any;
    }
    /** ************************************************************************* */
    const INT_VALUE: any;
    const FLOAT_VALUE: any;
    const POINTER_VALUE: any;
    const BOOL_VALUE: any;
    const UNSIGNEDCHAR_VALUE: any;
    namespace BuilderValue {
        function create(...args: any[]): any;
    }
}
