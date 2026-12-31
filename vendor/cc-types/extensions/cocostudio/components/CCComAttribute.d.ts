// Type declarations for src/extensions/cocostudio/components/CCComAttribute.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccs {
    /** The attribute component for Cocostudio. */
    class ComAttribute {
        constructor(...args: any[]);
    }
    interface ComAttribute {
        /** Construction of ccs.ComAttribute */
        ctor(...args: any[]): any;
        /** Initializes a ccs.ComAttribute */
        init(...args: any[]): any;
        /** Sets int attribute */
        setInt(key: string, value?: any, ...args: any[]): any;
        /** Sets double attribute */
        setDouble(key: string, value?: any, ...args: any[]): any;
        /** Sets float attribute */
        setFloat(key: string, value?: any, ...args: any[]): any;
        /** Sets boolean attribute */
        setBool(key: string, value?: boolean, ...args: any[]): any;
        /** Sets string attribute */
        setString(key: string, value?: boolean, ...args: any[]): any;
        /** Sets object attribute */
        setObject(key: string, value?: any, ...args: any[]): any;
        /** Returns int value from attribute */
        getInt(key: string, ...args: any[]): number;
        /** Returns double value from attribute */
        getDouble(key: string, ...args: any[]): number;
        /** Returns float value from attribute */
        getFloat(key: string, ...args: any[]): number;
        /** Returns boolean value from attribute */
        getBool(key: string, ...args: any[]): boolean;
        /** Returns string value from attribute */
        getString(key: string, ...args: any[]): string;
        /** Returns object value from attribute */
        getObject(key: string, ...args: any[]): any;
        /** Parses json file. */
        parse(filename: any, ...args: any[]): any;
    }
    namespace ComAttribute {
        /** allocates and initializes a ComAttribute.
         * @deprecated since v3.0, please use new construction instead. */
        function create(...args: any[]): ccs.ComAttribute;
    }
}
