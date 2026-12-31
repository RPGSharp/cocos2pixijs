// Type declarations for src/extensions/gui/control-extension/CCMenuPassive.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** The Spacer class */
    class Spacer {
        constructor(...args: any[]);
    }
    interface Spacer extends cc.Layer {}
    /** MenuPassive: The menu passive ui component */
    class MenuPassive {
        constructor(...args: any[]);
    }
    interface MenuPassive extends cc.Layer {
        /** Color: conforms with CCRGBAProtocol protocol */
        getColor(...args: any[]): any;
        /** Opacity: conforms with CCRGBAProtocol protocol */
        getOpacity(...args: any[]): any;
        /** initializes a CCMenu with it's items */
        initWithItems(item: any, args?: any, ...args_: any[]): any;
        /** align items vertically */
        alignItemsVertically(...args: any[]): any;
        /** align items vertically with padding */
        alignItemsVerticallyWithPadding(padding: any, ...args: any[]): any;
        /** align items horizontally */
        alignItemsHorizontally(...args: any[]): any;
        /** align items horizontally with padding */
        alignItemsHorizontallyWithPadding(padding: any, ...args: any[]): any;
        /** align items in rows of columns */
        alignItemsInColumns(columns: any, ...args: any[]): any;
        /** align items in columns of rows */
        alignItemsInRows(rows: any, ...args: any[]): any;
        ctor(...args: any[]): any;
        setColor(color?: any, ...args: any[]): any;
        setOpacity(opacity?: any, ...args: any[]): any;
        setOpacityModifyRGB(bValue?: any, ...args: any[]): any;
        isOpacityModifyRGB(...args: any[]): any;
    }
    namespace MenuPassive {
        /** creates an empty CCMenu */
        function create(...args: any[]): any;
        /** creates a CCMenu with it's item, then use addChild() to add */
        function createWithItem(...args: any[]): any;
    }
    namespace Spacer {
        function verticalSpacer(...args: any[]): any;
        function horizontalSpacer(...args: any[]): any;
    }
}
