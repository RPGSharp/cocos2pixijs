// Type declarations for src/extensions/spine/CCSkeleton.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace sp {
    /** <p> */
    class Skeleton {
        constructor(...args: any[]);
    }
    interface Skeleton extends cc.Node {
        /** The constructor of sp.Skeleton. override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. */
        ctor(...args: any[]): any;
        /** Initializes a sp.Skeleton. please do not call this function by yourself, you should pass the parameters to constructor to initialize it. */
        init(...args: any[]): any;
        /** Sets whether open debug slots. */
        setDebugSolots(enable: any, ...args: any[]): any;
        /** Sets whether open debug bones. */
        setDebugBones(enable: any, ...args: any[]): any;
        /** Sets whether open debug slots. */
        setDebugSlotsEnabled(enabled: any, ...args: any[]): any;
        /** Gets whether open debug slots. */
        getDebugSlotsEnabled(...args: any[]): any;
        /** Sets whether open debug bones. */
        setDebugBonesEnabled(enabled: any, ...args: any[]): any;
        /** Gets whether open debug bones. */
        getDebugBonesEnabled(...args: any[]): any;
        /** Sets the time scale of sp.Skeleton. */
        setTimeScale(scale: number, ...args: any[]): any;
        /** Initializes sp.Skeleton with Data. */
        initWithArgs(skeletonDataFile: any, atlasFile?: any, scale?: number, ...args: any[]): any;
        /** Returns the bounding box of sp.Skeleton. */
        getBoundingBox(...args: any[]): cc.Rect;
        /** Computes the world SRT from the local SRT for each bone. */
        updateWorldTransform(...args: any[]): any;
        /** Sets the bones and slots to the setup pose. */
        setToSetupPose(...args: any[]): any;
        /** Sets the bones to the setup pose, using the values from the `BoneData` list in the `SkeletonData`. */
        setBonesToSetupPose(...args: any[]): any;
        /** Sets the slots to the setup pose, using the values from the `SlotData` list in the `SkeletonData`. */
        setSlotsToSetupPose(...args: any[]): any;
        /** Finds a bone by name. This does a string comparison for every bone. */
        findBone(boneName: string, ...args: any[]): any;
        /** Finds a slot by name. This does a string comparison for every slot. */
        findSlot(slotName: string, ...args: any[]): any;
        /** Finds a skin by name and makes it the active skin. This does a string comparison for every skin. Note that setting the skin does not change which attachments are visible. */
        setSkin(skinName: any, ...args: any[]): any;
        /** Returns the attachment for the slot and attachment name. The skeleton looks first in its skin, then in the skeleton data’s default skin. */
        getAttachment(slotName: string, attachmentName?: string, ...args: any[]): any;
        /** Sets the attachment for the slot and attachment name. The skeleton looks first in its skin, then in the skeleton data’s default skin. */
        setAttachment(slotName: string, attachmentName?: string, ...args: any[]): any;
        /** Sets the premultiplied alpha value to sp.Skeleton. */
        setPremultipliedAlpha(premultiplied: number, ...args: any[]): any;
        /** Returns whether to enable premultiplied alpha. */
        isPremultipliedAlpha(...args: any[]): any;
        /** Sets skeleton data to sp.Skeleton. */
        setSkeletonData(skeletonData: any, ownsSkeletonData?: any, ...args: any[]): any;
        /** Return the renderer of attachment. */
        getTextureAtlas(regionAttachment: any, ...args: any[]): any;
        /** Returns the blendFunc of sp.Skeleton. */
        getBlendFunc(...args: any[]): cc.BlendFunc;
        /** Sets the blendFunc of sp.Skeleton, it won't have any effect for skeleton, skeleton is using slot's data to determine the blend function. */
        setBlendFunc(src: cc.BlendFunc | number, dst?: number, ...args: any[]): any;
        /** Update will be called automatically every frame if "scheduleUpdate" is called when the node is "live". */
        update(dt: number, ...args: any[]): any;
        onEnter(...args: any[]): any;
        onExit(...args: any[]): any;
        getTimeScale(...args: any[]): any;
    }
    namespace Skeleton {
        /** Creates a skeleton object.
         * @deprecated since v3.0, please use new sp.Skeleton(skeletonDataFile, atlasFile, scale) instead. */
        function create(skeletonDataFile: any, atlasFile?: any, scale?: number, ...args: any[]): sp.Skeleton;
    }
}
