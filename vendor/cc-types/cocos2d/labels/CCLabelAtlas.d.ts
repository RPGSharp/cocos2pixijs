// Type declarations for src/cocos2d/labels/CCLabelAtlas.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** using image file to print text label on the screen, might be a bit slower than cc.Label, similar to cc.LabelBMFont */
    class LabelAtlas {
        constructor(strText: string, charMapFile?: string, itemWidth?: number, itemHeight?: number, startCharMap?: string, ...args: any[]);
    }
    interface LabelAtlas extends cc.LabelBMFont {
        /** Content string of label */
        "string": string;
        /** <p> */
        ctor(...args: any[]): any;
        /** <p> */
        initWithString(strText?: any, charMapFile?: any, itemWidth?: any, itemHeight?: any, startCharMap?: any, ...args: any[]): any;
        /** Atlas generation. */
        updateAtlasValues(...args: any[]): any;
        setFntFile(...args: any[]): any;
    }
    namespace LabelAtlas {
        /** <p>
         * @deprecated since v3.0 please use new cc.LabelAtlas */
        function create(strText: string, charMapFile?: string, itemWidth?: number, itemHeight?: number, startCharMap?: string, ...args: any[]): cc.LabelAtlas;
    }
}
