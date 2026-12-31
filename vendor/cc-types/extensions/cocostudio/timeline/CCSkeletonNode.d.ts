// Type declarations for src/extensions/cocostudio/timeline/CCSkeletonNode.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccs {
    /** SkeletonNode */
    class SkeletonNode {
        constructor(...args: any[]);
    }
    interface SkeletonNode {
        ctor(...args: any[]): any;
        getBoneNode(boneName: any, ...args: any[]): any;
        getAllSubBonesMap(...args: any[]): any;
        changeSkins(boneSkinNameMap: any, ...args: any[]): any;
        addSkinGroup(groupName: any, boneSkinNameMap?: any, ...args: any[]): any;
        getBoundingBox(...args: any[]): any;
    }
}
