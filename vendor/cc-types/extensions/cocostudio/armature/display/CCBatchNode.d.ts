// Type declarations for src/extensions/cocostudio/armature/display/CCBatchNode.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccs {
    /** A batchNode to Armature */
    class BatchNode {
        constructor(...args: any[]);
    }
    interface BatchNode extends cc.Node {
        ctor(...args: any[]): any;
        init(...args: any[]): any;
        addChild(child?: any, zOrder?: any, tag?: any, ...args: any[]): any;
        removeChild(child?: any, cleanup?: any, ...args: any[]): any;
        visit(renderer?: any, parentTransform?: any, parentTransformUpdated?: any, ...args: any[]): any;
        draw(renderer?: any, transform?: any, transformUpdated?: any, ...args: any[]): any;
    }
    namespace BatchNode {
        /** @deprecated since v3.1, please use new construction instead */
        function create(...args: any[]): ccs.BatchNode;
    }
}
