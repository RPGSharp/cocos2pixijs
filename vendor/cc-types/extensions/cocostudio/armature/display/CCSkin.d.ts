// Type declarations for src/extensions/cocostudio/armature/display/CCSkin.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccs {
    /** ccs.Bone uses ccs.Skin to displays on screen. */
    class Skin {
        constructor(fileName?: string, rect?: cc.Rect, ...args: any[]);
    }
    interface Skin {
        /** The data of the skin */
        skinData: any;
        /** The bone of the skin */
        bone: ccs.Bone;
        /** <@readonly> The displayed name of skin */
        displayName: string;
        /** Initializes with sprite frame name */
        initWithSpriteFrameName(spriteFrameName: string, ...args: any[]): boolean;
        /** Initializes with texture file name. */
        initWithFile(fileName: string, rect?: cc.Rect, ...args: any[]): boolean;
        /** Sets skin data to ccs.Skin. */
        setSkinData(skinData: ccs.BaseData, ...args: any[]): any;
        /** Returns skin date of ccs.Skin. */
        getSkinData(...args: any[]): ccs.BaseData;
        /** Updates armature skin's transform with skin transform and bone's transform. */
        updateArmatureTransform(...args: any[]): any;
        /** Returns skin's world transform. */
        getNodeToWorldTransform(...args: any[]): cc.AffineTransform;
        /** Sets the bone reference to ccs.Skin. */
        setBone(bone: any, ...args: any[]): any;
        /** Returns the bone reference of ccs.Skin. */
        getBone(...args: any[]): null;
        /** display name getter */
        getDisplayName(...args: any[]): string;
        ctor(...args: any[]): any;
        getNodeToWorldTransformAR(...args: any[]): any;
    }
    namespace Skin {
        /** allocates and initializes a skin.
         * @deprecated since v3.1, please use new construction instead */
        function create(fileName?: string, rect?: cc.Rect, ...args: any[]): ccs.Skin;
        /** allocates and initializes a skin.
         * @deprecated since v3.1, please use new construction instead */
        function createWithSpriteFrameName(spriteFrameName: string, ...args: any[]): ccs.Skin;
    }
}
