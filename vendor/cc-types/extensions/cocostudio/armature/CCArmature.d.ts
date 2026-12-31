// Type declarations for src/extensions/cocostudio/armature/CCArmature.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccs {
    /** The main class of Armature, it plays armature animation, manages and updates bones' state. */
    class Armature {
        constructor(...args: any[]);
    }
    interface Armature {
        /** The parent bone of the armature node */
        parentBone: ccs.Bone;
        /** The animation */
        animation: ccs.ArmatureAnimation;
        /** The armature data */
        armatureData: ccs.ArmatureData;
        /** The name of the armature */
        name: string;
        /** The batch node of the armature */
        batchNode: cc.SpriteBatchNode;
        /** The version */
        version: number;
        /** The body of the armature */
        body: any;
        /** <@writeonly> The collider filter of the armature */
        colliderFilter: ccs.ColliderFilter;
        /** Create a armature node. */
        ctor(...args: any[]): any;
        /** Initializes a CCArmature with the specified name and CCBone */
        init(name?: string, parentBone?: ccs.Bone, ...args: any[]): boolean;
        /** create a bone with name */
        createBone(boneName: string, ...args: any[]): ccs.Bone;
        /** Add a Bone to this Armature */
        addBone(bone: ccs.Bone, parentName?: string, ...args: any[]): any;
        /** Remove a bone with the specified name. If recursion it will also remove child Bone recursively. */
        removeBone(bone: ccs.Bone, recursion?: boolean, ...args: any[]): any;
        /** Gets a bone with the specified name */
        getBone(name: string, ...args: any[]): ccs.Bone;
        /** Change a bone's parent with the specified parent name. */
        changeBoneParent(bone: ccs.Bone, parentName?: string, ...args: any[]): any;
        /** Get CCArmature's bone dictionary */
        getBoneDic(...args: any[]): any;
        /** Set contentSize and Calculate anchor point. */
        updateOffsetPoint(...args: any[]): any;
        /** Sets animation to this Armature */
        setAnimation(animation: ccs.ArmatureAnimation, ...args: any[]): any;
        /** Gets the animation of this Armature. */
        getAnimation(...args: any[]): ccs.ArmatureAnimation;
        /** armatureTransformDirty getter */
        getArmatureTransformDirty(...args: any[]): boolean;
        /** The update callback of ccs.Armature, it updates animation's state and updates bone's state. */
        update(dt: number, ...args: any[]): any;
        /** The callback when ccs.Armature enter stage. */
        onEnter(...args: any[]): any;
        /** The callback when ccs.Armature exit stage. */
        onExit(...args: any[]): any;
        /** This boundingBox will calculate all bones' boundingBox every time */
        getBoundingBox(...args: any[]): cc.Rect;
        /** when bone  contain the point ,then return it. */
        getBoneAtPoint(x: number, y?: number, ...args: any[]): ccs.Bone;
        /** Sets parent bone of this Armature */
        setParentBone(parentBone: ccs.Bone, ...args: any[]): any;
        /** Return parent bone of ccs.Armature. */
        getParentBone(...args: any[]): ccs.Bone;
        /** draw contour */
        drawContour(...args: any[]): any;
        /** Sets the blendFunc to ccs.Armature */
        setBlendFunc(blendFunc: cc.BlendFunc | number, dst?: number, ...args: any[]): any;
        /** Returns the blendFunc of ccs.Armature */
        getBlendFunc(...args: any[]): cc.BlendFunc;
        /** set collider filter */
        setColliderFilter(filter: ccs.ColliderFilter, ...args: any[]): any;
        /** Returns the armatureData of ccs.Armature */
        getArmatureData(...args: any[]): ccs.ArmatureData;
        /** Sets armatureData to this Armature */
        setArmatureData(armatureData: ccs.ArmatureData, ...args: any[]): any;
        /** version getter */
        getVersion(...args: any[]): number;
        /** version setter */
        setVersion(version: number, ...args: any[]): any;
        visit(parent: any, ...args: any[]): any;
        addChild(child: any, localZOrder?: any, tag?: any, ...args: any[]): any;
        getOffsetPoints(...args: any[]): any;
        setBody(body: any, ...args: any[]): any;
        getShapeList(...args: any[]): any;
        getBody(...args: any[]): any;
        getBatchNode(...args: any[]): any;
        setBatchNode(batchNode: any, ...args: any[]): any;
    }
    namespace Armature {
        /** Allocates an armature, and use the ArmatureData named name in ArmatureDataManager to initializes the armature.
         * @deprecated since v3.1, please use new construction instead */
        function create(name?: string, parentBone?: ccs.Bone, ...args: any[]): ccs.Armature;
    }
}
