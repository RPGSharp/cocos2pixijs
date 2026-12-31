// Type declarations for src/cocos2d/core/platform/CCSAXParser.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** A SAX Parser */
    class SAXParser {
        constructor(...args: any[]);
    }
    interface SAXParser extends cc.Class {
        ctor(...args: any[]): any;
        parse(xmlTxt: any, ...args: any[]): any;
    }
    class saxParser {
        constructor(...args: any[]);
    }
    interface saxParser {
        /** Constructor of cc.SAXParser */
        ctor(...args: any[]): any;
        parse(xmlTxt: string, ...args: any[]): Document;
    }
    /** cc.plistParser is a singleton object for parsing plist files */
    class PlistParser {
        constructor(...args: any[]);
    }
    interface PlistParser extends cc.SAXParser {
        parse(xmlTxt: any, ...args: any[]): any;
    }
    class plistParser {
        constructor(...args: any[]);
    }
    interface plistParser {
        /** parse a xml string as plist object. */
        parse(xmlTxt: string, ...args: any[]): any;
    }
}
