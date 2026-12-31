// Type declarations for src/extensions/cocostudio/armature/display/CCDisplayManager.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccs {
    /** The display manager for CocoStudio Armature bone. */
    class DisplayManager {
        constructor(bone: ccs.Bone, ...args: any[]);
    }
    interface DisplayManager extends cc.Class {
        /** Initializes a ccs.DisplayManager. */
        init(bone: any, ...args: any[]): any;
        /** <p> */
        addDisplay(display: ccs.DisplayData | cc.Node, index?: number, ...args: any[]): any;
        /** Removes display node from list. */
        removeDisplay(index: number, ...args: any[]): any;
        /** Returns the display node list. */
        getDecorativeDisplayList(...args: any[]): any[];
        /** <p> */
        changeDisplayWithIndex(index: number, force?: boolean, ...args: any[]): any;
        /** Change display by name. @see changeDisplayWithIndex. */
        changeDisplayWithName(name: string, force?: boolean, ...args: any[]): any;
        /** Sets current decorative display. */
        setCurrentDecorativeDisplay(decoDisplay: ccs.DecorativeDisplay, ...args: any[]): any;
        /** Returns the current display render node. */
        getDisplayRenderNode(...args: any[]): cc.Node;
        /** Returns the type of display render node. */
        getDisplayRenderNodeType(...args: any[]): number;
        /** Returns the index of display render node. */
        getCurrentDisplayIndex(...args: any[]): number;
        /** Returns the current decorative display */
        getCurrentDecorativeDisplay(...args: any[]): ccs.DecorativeDisplay;
        /** Gets a decorative display by index. */
        getDecorativeDisplayByIndex(index: any, ...args: any[]): ccs.DecorativeDisplay;
        /** <p> */
        initDisplayList(boneData: ccs.BoneData, ...args: any[]): any;
        /** Check if the position is inside the bone. */
        containPoint(point: cc.Point | number, y?: number, ...args: any[]): any;
        /** <p> */
        setVisible(visible: any, ...args: any[]): any;
        /** Determines if the display is visible */
        isVisible(...args: any[]): any;
        ctor(...args: any[]): any;
        getContentSize(...args: any[]): any;
        getBoundingBox(...args: any[]): any;
        getAnchorPoint(...args: any[]): any;
        getAnchorPointInPoints(...args: any[]): any;
        getForceChangeDisplay(...args: any[]): any;
        release(...args: any[]): any;
    }
    namespace DisplayManager {
        /** Allocates and initializes a display manager with ccs.Bone.
         * @deprecated since v3.1, please use new construction instead */
        function create(bone: ccs.Bone, ...args: any[]): ccs.DisplayManager;
    }
}
