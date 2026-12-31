// Type declarations for src/extensions/cocostudio/armature/CCBone.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccs {
    /** The Bone of Armature, it has bone data, display manager and transform data for armature. */
    class Bone {
        constructor(name?: string, ...args: any[]);
    }
    interface Bone {
        /** The bone data */
        boneData: ccs.BoneData;
        /** The armature */
        armature: ccs.Armature;
        /** The parent bone */
        parentBone: ccs.Bone;
        /** The child armature */
        childArmature: ccs.Armature;
        /** <@readonly> All children bones */
        childrenBone: any[];
        /** <@readonly> Tween */
        tween: ccs.Tween;
        /** <@readonly> The tween data */
        tweenData: ccs.FrameData;
        /** The collider filter */
        colliderFilter: ccs.ColliderFilter;
        /** The displayManager */
        displayManager: ccs.DisplayManager;
        /** Indicate whether force the bone to show When CCArmature play a animation and there isn't a CCMovementBoneData of this bone in this CCMovementData. */
        ignoreMovementBoneData: boolean;
        /** The name of the bone */
        name: string;
        /** Indicate whether the blend is dirty */
        blendDirty: boolean;
        /** Initializes a ccs.Bone with the specified name */
        init(name: string, ...args: any[]): boolean;
        /** Sets the boneData to ccs.Bone. */
        setBoneData(boneData: ccs.BoneData, ...args: any[]): any;
        /** Returns boneData of ccs.Bone. */
        getBoneData(...args: any[]): ccs.BoneData;
        /** Sets the armature reference to ccs.Bone. */
        setArmature(armature: ccs.Armature, ...args: any[]): any;
        /** Returns the armature reference of ccs.Bone. */
        getArmature(...args: any[]): ccs.Armature;
        /** Updates worldTransform by tween data and updates display state */
        update(delta: number, ...args: any[]): any;
        /** Sets BlendFunc to ccs.Bone. */
        setBlendFunc(blendFunc: cc.BlendFunc | number, dst?: number, ...args: any[]): any;
        /** Updates display color */
        updateColor(...args: any[]): any;
        /** Updates display zOrder */
        updateZOrder(...args: any[]): any;
        /** Adds a child to this bone, and it will let this child call setParent(ccs.Bone) function to set self to it's parent */
        addChildBone(child: ccs.Bone, ...args: any[]): any;
        /** Removes a child bone */
        removeChildBone(bone: ccs.Bone, recursion?: boolean, ...args: any[]): any;
        /** Removes itself from its parent ccs.Bone. */
        removeFromParent(recursion: boolean, ...args: any[]): any;
        /** Sets parent bone to ccs.Bone. */
        setParentBone(parent: ccs.Bone, ...args: any[]): any;
        /** Returns the parent bone of ccs.Bone. */
        getParentBone(...args: any[]): ccs.Bone;
        /** Sets ccs.Bone's child armature */
        setChildArmature(armature: ccs.Armature, ...args: any[]): any;
        /** Returns ccs.Bone's child armature. */
        getChildArmature(...args: any[]): ccs.Armature;
        /** Return the tween of ccs.Bone */
        getTween(...args: any[]): ccs.Tween;
        /** Sets the local zOrder to ccs.Bone. */
        setLocalZOrder(zOrder: number, ...args: any[]): any;
        /** Return the worldTransform of ccs.Bone. */
        getNodeToArmatureTransform(...args: any[]): cc.AffineTransform;
        /** Returns the world transform of ccs.Bone. */
        getNodeToWorldTransform(...args: any[]): cc.AffineTransform;
        /** Returns the display render node. */
        getDisplayRenderNode(...args: any[]): cc.Node;
        /** Returns the type of display render node */
        getDisplayRenderNodeType(...args: any[]): number;
        /** Add display and use  _displayData init the display. */
        addDisplay(displayData: ccs.DisplayData, index?: number, ...args: any[]): any;
        /** Removes display by index. */
        removeDisplay(index: number, ...args: any[]): any;
        /** Changes display by index
         * @deprecated since v3.0, please use changeDisplayWithIndex instead. */
        changeDisplayByIndex(index: number, force?: boolean, ...args: any[]): any;
        /** Changes display by name
         * @deprecated since v3.0, please use changeDisplayWithName instead. */
        changeDisplayByName(name: string, force?: boolean, ...args: any[]): any;
        /** Changes display with index */
        changeDisplayWithIndex(index: number, force?: boolean, ...args: any[]): any;
        /** Changes display with name */
        changeDisplayWithName(name: string, force?: boolean, ...args: any[]): any;
        /** Returns the collide detector of ccs.Bone. */
        getColliderDetector(...args: any[]): any;
        /** Sets collider filter to ccs.Bone. */
        setColliderFilter(filter: ccs.ColliderFilter, ...args: any[]): any;
        /** Returns collider filter of ccs.Bone. */
        getColliderFilter(...args: any[]): any;
        /** Sets ccs.Bone's transform dirty flag. */
        setTransformDirty(dirty: boolean, ...args: any[]): any;
        /** Returns ccs.Bone's transform dirty flag whether is dirty. */
        isTransformDirty(...args: any[]): boolean;
        /** displayManager dirty getter */
        getDisplayManager(...args: any[]): ccs.DisplayManager;
        /** When CCArmature play a animation, if there is not a CCMovementBoneData of this bone in this CCMovementData, this bone will hide.   <br/> */
        setIgnoreMovementBoneData(bool: boolean, ...args: any[]): any;
        /** Returns whether is ignore movement bone data. */
        isIgnoreMovementBoneData(...args: any[]): boolean;
        /** Returns the blendFunc of ccs.Bone. */
        getBlendFunc(...args: any[]): cc.BlendFunc;
        /** Sets blend dirty flag */
        setBlendDirty(dirty: boolean, ...args: any[]): any;
        /** Returns the blend dirty flag whether is dirty. */
        isBlendDirty(...args: any[]): any;
        /** Returns the tweenData of ccs.Bone. */
        getTweenData(...args: any[]): ccs.FrameData;
        /** Returns the world information of ccs.Bone. */
        getWorldInfo(...args: any[]): ccs.BaseData;
        /** Returns the children of ccs.Bone
         * @deprecated since v3.0, please use getChildren instead. */
        getChildrenBone(...args: any[]): any[];
        /** Returns the worldTransform of ccs.Bone.
         * @deprecated since v3.0, please use getNodeToArmatureTransform instead. */
        nodeToArmatureTransform(...args: any[]): cc.AffineTransform;
        /** @deprecated Returns the world affine transform matrix. The matrix is in Pixels. */
        nodeToWorldTransform(...args: any[]): cc.AffineTransform;
        /** Returns the collider body list in this bone.
         * @deprecated since v3.0, please use getColliderDetector to get a delector, and calls its getColliderBodyList instead. */
        getColliderBodyList(...args: any[]): any[] | null;
        /** Returns whether is ignore movement bone data.
         * @deprecated since v3.0, please isIgnoreMovementBoneData instead. */
        getIgnoreMovementBoneData(...args: any[]): boolean;
        ctor(...args: any[]): any;
    }
    namespace Bone {
        /** Allocates and initializes a bone.
         * @deprecated since v3.1, please use new construction instead */
        function create(...args: any[]): ccs.Bone;
        function CanvasRenderCmd(...args: any[]): any;
        function WebGLRenderCmd(...args: any[]): any;
        const RenderCmd: any;
    }
}
