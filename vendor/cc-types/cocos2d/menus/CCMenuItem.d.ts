// Type declarations for src/cocos2d/menus/CCMenuItem.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** Subclass cc.MenuItem (or any subclass) to create your custom cc.MenuItem objects. */
    class MenuItem {
        constructor(callback: Function | string, target?: cc.Node, ...args: any[]);
    }
    interface MenuItem extends cc.Node {
        /** Constructor of cc.MenuItem */
        ctor(...args: any[]): any;
        /** return whether MenuItem is selected */
        isSelected(...args: any[]): boolean;
        /** set the target/selector of the menu item
         * @deprecated since v3.0 */
        setTarget(selector: Function | string, rec?: cc.Node, ...args: any[]): any;
        /** return whether MenuItem is Enabled */
        isEnabled(...args: any[]): boolean;
        /** set enable value of MenuItem */
        setEnabled(enable: boolean, ...args: any[]): any;
        /** initializes a cc.MenuItem with callback */
        initWithCallback(callback: Function | string, target?: cc.Node, ...args: any[]): boolean;
        /** return rect value of cc.MenuItem */
        rect(...args: any[]): cc.Rect;
        /** set the cc.MenuItem selected same as setIsSelected(true) */
        selected(...args: any[]): any;
        /** set the cc.MenuItem unselected same as setIsSelected(false) */
        unselected(...args: any[]): any;
        /** set the callback to the menu item */
        setCallback(callback: Function | string, target?: cc.Node, ...args: any[]): any;
        /** call the selector with target */
        activate(...args: any[]): any;
    }
    /** Any cc.Node that supports the cc.LabelProtocol protocol can be added.<br/> */
    class MenuItemLabel {
        constructor(label: cc.Node, selector?: Function | string, target?: cc.Node, ...args: any[]);
    }
    interface MenuItemLabel extends cc.MenuItem {
        /** Content string of label item */
        "string": string;
        /** Label of label item */
        label: cc.Node;
        /** Color of label when it's disabled */
        disabledColor: cc.Color;
        /** Constructor of cc.MenuItemLabel */
        ctor(...args: any[]): any;
        /** return the disable color for this cc.MenuItemLabel */
        getDisabledColor(...args: any[]): cc.Color;
        /** set the disable color for this cc.MenuItemLabel */
        setDisabledColor(color: cc.Color, ...args: any[]): any;
        /** return label of cc.MenuItemLabel */
        getLabel(...args: any[]): cc.Node;
        /** set a label for cc.MenuItemLabel */
        setLabel(label: cc.Node, ...args: any[]): any;
        /** set enable value to cc.MenuItemLabel */
        setEnabled(enabled: boolean, ...args: any[]): any;
        /** initializes a cc.MenuItemLabel with a label */
        initWithLabel(label: cc.Node, selector?: Function | string, target?: cc.Node, ...args: any[]): boolean;
        /** set the string for  cc.MenuItemLabel */
        setString(label: string, ...args: any[]): any;
        /** return the string of cc.MenuItemLabel */
        getString(...args: any[]): string;
        /** activate the menu item */
        activate(...args: any[]): any;
        /** menu item is selected (runs callback) */
        selected(...args: any[]): any;
        /** menu item goes back to unselected state */
        unselected(...args: any[]): any;
    }
    /** Helper class that creates a MenuItemLabel class with a LabelAtlas */
    class MenuItemAtlasFont {
        constructor(value: string, charMapFile?: string, itemWidth?: number, itemHeight?: number, startCharMap?: string, callback?: any, target?: any, ...args: any[]);
    }
    interface MenuItemAtlasFont extends cc.MenuItemLabel {
        /** the contructor of cc.MenuItemAtlasFont */
        ctor(...args: any[]): any;
        /** initializes a cc.MenuItemAtlasFont with string */
        initWithString(value: string, charMapFile?: string, itemWidth?: number, itemHeight?: number, startCharMap?: string, callback?: any, target?: any, ...args: any[]): boolean;
    }
    /** Helper class that creates a CCMenuItemLabel class with a Label */
    class MenuItemFont {
        constructor(value: string, callback?: Function | string, target?: cc.Node, ...args: any[]);
    }
    interface MenuItemFont extends cc.MenuItemLabel {
        /** Font size of font item */
        fontSize: number;
        /** Font name of font item */
        fontName: string;
        /** Constructor of cc.MenuItemFont */
        ctor(...args: any[]): any;
        /** initializes cc.MenuItemFont with  string */
        initWithString(value: string, callback?: Function | string, target?: cc.Node, ...args: any[]): boolean;
        /** set the font size for cc.MenuItemFont */
        setFontSize(s: number, ...args: any[]): any;
        /** return the font size of cc.MenuItemFont */
        getFontSize(...args: any[]): number;
        /** set the font name for cc.MenuItemFont */
        setFontName(name: string, ...args: any[]): any;
        /** return the font name for cc.MenuItemFont */
        getFontName(...args: any[]): string;
    }
    /** CCMenuItemSprite accepts CCNode<CCRGBAProtocol> objects as items.<br/> */
    class MenuItemSprite {
        constructor(normalSprite: any, selectedSprite?: any, three?: any, four?: any, five?: any, ...args: any[]);
    }
    interface MenuItemSprite extends cc.MenuItem {
        /** Sprite in normal state */
        normalImage: cc.Sprite;
        /** Sprite in selected state */
        selectedImage: cc.Sprite;
        /** Sprite in disabled state */
        disabledImage: cc.Sprite;
        /** Constructor of cc.MenuItemSprite */
        ctor(...args: any[]): any;
        /** return the normal status image(cc.Sprite) */
        getNormalImage(...args: any[]): cc.Sprite;
        /** set the normal status image(cc.Sprite) */
        setNormalImage(normalImage: cc.Sprite, ...args: any[]): any;
        /** return the selected status image(cc.Sprite) of cc.MenuItemSprite */
        getSelectedImage(...args: any[]): cc.Sprite;
        /** set the selected status image(cc.Sprite) */
        setSelectedImage(selectedImage: cc.Sprite, ...args: any[]): any;
        /** return the disabled status of cc.MenuItemSprite */
        getDisabledImage(...args: any[]): cc.Sprite;
        /** set the disabled status image(cc.Sprite) */
        setDisabledImage(disabledImage: cc.Sprite, ...args: any[]): any;
        /** initializes cc.MenuItemSprite with a cc.Sprite */
        initWithNormalSprite(normalSprite: cc.Node, selectedSprite?: cc.Node, disabledSprite?: cc.Node, callback?: Function | string, target?: cc.Node, ...args: any[]): boolean;
        /** menu item is selected (runs callback) */
        selected(...args: any[]): any;
        /** menu item goes back to unselected state */
        unselected(...args: any[]): any;
        /** set cc.MenuItemSprite  enable to receive the touch event */
        setEnabled(bEnabled: boolean, ...args: any[]): any;
    }
    /** cc.MenuItemImage accepts images as items.<br/> */
    class MenuItemImage {
        constructor(normalImage: any, selectedImage?: any, disabledImage?: any, callback?: any, target?: cc.Node | null, ...args: any[]);
    }
    interface MenuItemImage extends cc.MenuItemSprite {
        /** Constructor of cc.MenuItemImage */
        ctor(...args: any[]): any;
        /** sets the sprite frame for the normal image */
        setNormalSpriteFrame(frame: cc.SpriteFrame, ...args: any[]): any;
        /** sets the sprite frame for the selected image */
        setSelectedSpriteFrame(frame: cc.SpriteFrame, ...args: any[]): any;
        /** sets the sprite frame for the disabled image */
        setDisabledSpriteFrame(frame: cc.SpriteFrame, ...args: any[]): any;
        /** initializes a cc.MenuItemImage */
        initWithNormalImage(normalImage: any, selectedImage?: any, disabledImage?: any, callback?: any, target?: cc.Node | null, ...args: any[]): any;
    }
    /** A simple container class that "toggles" it's inner items<br/> */
    class MenuItemToggle {
        constructor(...args: any[]);
    }
    interface MenuItemToggle extends cc.MenuItem {
        /** Sub items */
        subItems: any[];
        /** Index of selected sub item */
        selectedIndex: number;
        enabled: any;
        "string": string;
        disabledColor: cc.Color;
        label: cc.Node;
        fontSize: number;
        fontName: string;
        normalImage: cc.Sprite;
        selectedImage: cc.Sprite;
        disabledImage: cc.Sprite;
        /** Constructor of cc.MenuItemToggle */
        ctor(...args: any[]): any;
        /** return the opacity of cc.MenuItemToggle */
        getOpacity(...args: any[]): any;
        /** set the opacity for cc.MenuItemToggle */
        setOpacity(opacity: number, ...args: any[]): any;
        /** return the color of cc.MenuItemToggle */
        getColor(...args: any[]): cc.Color;
        /** set the color for cc.MenuItemToggle */
        setColor(color: cc.Color, ...args: any[]): any;
        /** return the index of selected */
        getSelectedIndex(...args: any[]): number;
        /** set the seleceted index for cc.MenuItemToggle */
        setSelectedIndex(SelectedIndex: number, ...args: any[]): any;
        /** similar to get children,return the sumItem array. */
        getSubItems(...args: any[]): any[];
        /** set the subitem for cc.MenuItemToggle */
        setSubItems(subItems: cc.MenuItem, ...args: any[]): any;
        /** initializes a cc.MenuItemToggle with items */
        initWithItems(args: any, secondTolast?: Function | string, last?: cc.Node, ...args_: any[]): boolean;
        /** add the subitem for cc.MenuItemToggle */
        addSubItem(item: cc.MenuItem, ...args: any[]): any;
        /** activate the menu item */
        activate(...args: any[]): any;
        /** menu item is selected (runs callback) */
        selected(...args: any[]): any;
        /** menu item goes back to unselected state */
        unselected(...args: any[]): any;
        /** set the enable status for cc.MenuItemToggle */
        setEnabled(enabled: boolean, ...args: any[]): any;
        /** returns the selected item   (deprecated in -x, please use getSelectedItem instead.) */
        selectedItem(...args: any[]): cc.MenuItem;
        /** returns the selected item. */
        getSelectedItem(...args: any[]): cc.MenuItem;
        /** * <p> */
        onEnter(...args: any[]): any;
    }
    /** ************************************************************************* */
    const _globalFontSize: any;
    const _globalFontName: any;
    const _globalFontNameRelease: any;
    namespace MenuItem {
        /** creates an empty menu item with target and callback<br/>
         * @deprecated since v3.0, please use new cc.MenuItem(callback,target) instead */
        function create(callback: Function | string, target?: cc.Node, ...args: any[]): cc.MenuItem;
    }
    namespace MenuItemLabel {
        /** @deprecated since v3.0 ,please use new cc.MenuItemLabel(label,selector,target) instead */
        function create(label: cc.Node, selector?: any, target?: any, ...args: any[]): cc.MenuItemLabel;
    }
    namespace MenuItemAtlasFont {
        /** create menu item from string with font
         * @deprecated since v3.0 ,please use new cc.MenuItemAtlasFont() instead. */
        function create(value: string, charMapFile?: string, itemWidth?: number, itemHeight?: number, startCharMap?: string, callback?: any, target?: any, ...args: any[]): cc.MenuItemAtlasFont;
    }
    namespace MenuItemFont {
        /** a shared function to set the fontSize for menuitem font */
        function setFontSize(fontSize: number, ...args: any[]): any;
        /** a shared function to get the font size for menuitem font */
        function fontSize(...args: any[]): number;
        /** a shared function to set the fontsize for menuitem font */
        function setFontName(...args: any[]): any;
        /** a shared function to get the font name for menuitem font */
        function fontName(...args: any[]): string;
        /** create a menu item from string
         * @deprecated since v3.0, please use new construction instead */
        function create(value: string, callback?: any, target?: any, ...args: any[]): cc.MenuItemFont;
    }
    namespace MenuItemSprite {
        /** create a menu item from sprite
         * @deprecated since v3.0 please use new cc.MenuItemSprite(normalSprite, selectedSprite, three, four, five) instead */
        function create(normalSprite: HTMLImageElement, selectedSprite?: any, three?: any, four?: any, five?: any, ...args: any[]): cc.MenuItemSprite;
    }
    namespace MenuItemImage {
        /** creates a new menu item image
         * @deprecated since v3.0, please use new cc.MenuItemImage(normalImage, selectedImage, three, four, five) instead. */
        function create(normalImage: string, selectedImage?: string, three?: string | cc.Node, four?: any, five?: any, ...args: any[]): cc.MenuItemImage;
    }
    namespace MenuItemToggle {
        /** create a simple container class that "toggles" it's inner items<br/>
         * @deprecated since v3.0 please use new cc.MenuItemToggle(params) instead */
        function create(...args: any[]): cc.MenuItemToggle;
    }
}
