// Type declarations for src/extensions/cocostudio/trigger/ObjectFactory.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccs {
    /** The singleton object that creating object factory, it creates object with class name, and manager the type mapping. */
    class objectFactory {
        constructor(...args: any[]);
    }
    interface objectFactory {
        /** Creates object with class name. if the the class name without register in type map, it returns null. */
        createObject(className: string, ...args: any[]): any;
        /** Registers class type in type map. */
        registerType(t: ccs.TInfo, ...args: any[]): any;
        /** Creates ccui widget object. */
        createGUI(name: string, ...args: any[]): ccui.Widget | null;
        removeAll(...args: any[]): any;
    }
    class TInfo {
        constructor(...args: any[]);
    }
    interface TInfo {
        ctor(...args: any[]): any;
    }
}
