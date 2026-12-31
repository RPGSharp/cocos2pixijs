// Type declarations for src/cocos2d/core/platform/CCClass.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** The base Class implementation (does nothing) */
    class Class {
        constructor(...args: any[]);
    }
    interface Class {}
    /** Common getter setter configuration function */
    function defineGetterSetter(proto: any, prop?: string, getter?: Function, setter?: Function, getterName?: string, setterName?: string, ...args: any[]): any;
    /** Create a new object and copy all properties in an exist object to the new object */
    function clone(obj: any, ...args: any[]): any;
    function inject(...args: any[]): any;
    namespace Class {
        /** Create a new Class that inherits from this Class */
        function extend(props: any, ...args: any[]): Function;
    }
}
