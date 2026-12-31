// Type declarations for src/extensions/cocostudio/timeline/CCBoneNode.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccs {
    /** BoneNode */
    class BoneNode {
        constructor(...args: any[]);
    }
    interface BoneNode {
        ctor(...args: any[]): any;
        visit(parent: any, ...args: any[]): any;
        addSkin(skin: any, display?: any, hideOthers__false__?: any, ...args: any[]): any;
        getChildBones(...args: any[]): any;
        getSkins(...args: any[]): any;
        displaySkin(skin: any, hideOthers?: any, ...args: any[]): any;
        getVisibleSkins(...args: any[]): any;
        getRootSkeletonNode(...args: any[]): any;
        getAllSubBones(...args: any[]): any;
        getAllSubSkins(...args: any[]): any;
        addChild(child: any, localZOrder?: any, tag?: any, ...args: any[]): any;
        removeChild(child: any, cleanup?: any, ...args: any[]): any;
        setBlendFunc(blendFunc: any, ...args: any[]): any;
        getBlendFunc(...args: any[]): any;
        setDebugDrawLength(length: any, ...args: any[]): any;
        getDebugDrawLength(...args: any[]): any;
        setDebugDrawWidth(width: any, ...args: any[]): any;
        getDebugDrawWidth(...args: any[]): any;
        setDebugDrawEnabled(isDebugDraw: any, ...args: any[]): any;
        isDebugDrawEnabled(...args: any[]): any;
        setDebugDrawColor(color: any, ...args: any[]): any;
        getDebugDrawColor(...args: any[]): any;
        getVisibleSkinsRect(...args: any[]): any;
        getBoundingBox(...args: any[]): any;
        batchBoneDrawToSkeleton(bone: any, ...args: any[]): any;
        setLocalZOrder(localZOrder: any, ...args: any[]): any;
        setName(name: any, ...args: any[]): any;
        setContentSize(contentSize: any, ...args: any[]): any;
        setAnchorPoint(anchorPoint: any, ...args: any[]): any;
        setVisible(visible: any, ...args: any[]): any;
        sortAllChildren(...args: any[]): any;
    }
}
