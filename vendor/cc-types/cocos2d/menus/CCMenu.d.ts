// Type declarations for src/cocos2d/menus/CCMenu.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** <p> Features and Limitation:<br/> */
    class Menu {
        constructor(menuItems: any, ...args: any[]);
    }
    interface Menu extends cc.Layer {
        /** Constructor of cc.Menu override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. */
        ctor(...args: any[]): any;
        /** <p> */
        onEnter(...args: any[]): any;
        /** return whether or not the menu will receive events */
        isEnabled(...args: any[]): boolean;
        /** set whether or not the menu will receive events */
        setEnabled(enabled: boolean, ...args: any[]): any;
        /** initializes a cc.Menu with it's items */
        initWithItems(args: any[], ...args_: any[]): boolean;
        /** initializes a cc.Menu with a Array of cc.MenuItem objects */
        initWithArray(arrayOfItems: any[], ...args: any[]): boolean;
        /** add a child for  cc.Menu */
        addChild(child?: any, zOrder?: any, tag?: any, ...args: any[]): any;
        /** align items vertically with default padding */
        alignItemsVertically(...args: any[]): any;
        /** align items vertically with specified padding */
        alignItemsVerticallyWithPadding(padding: number, ...args: any[]): any;
        /** align items horizontally with default padding */
        alignItemsHorizontally(...args: any[]): any;
        /** align items horizontally with specified padding */
        alignItemsHorizontallyWithPadding(padding: number, ...args: any[]): any;
        /** align items in columns */
        alignItemsInColumns(__Multiple_Arguments__: any, ...args: any[]): any;
        /** align menu items in rows */
        alignItemsInRows(__Multiple_arguments__: any, ...args: any[]): any;
        /** remove a child from cc.Menu */
        removeChild(child?: any, cleanup?: any, ...args: any[]): any;
        /** <p> */
        onExit(...args: any[]): any;
        updateAlign(...args: any[]): any;
    }
    const MENU_STATE_WAITING: number;
    const MENU_STATE_TRACKING_TOUCH: number;
    const MENU_HANDLER_PRIORITY: number;
    const DEFAULT_PADDING: number;
    namespace Menu {
        /** create a new menu
         * @deprecated since v3.0, please use new cc.Menu(menuitem1, menuitem2, menuitem3) to create a new menu */
        function create(menuItems: any, ...args: any[]): cc.Menu;
    }
}
