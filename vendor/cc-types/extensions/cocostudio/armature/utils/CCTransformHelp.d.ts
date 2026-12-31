// Type declarations for src/extensions/cocostudio/armature/utils/CCTransformHelp.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccs {
    class TransformHelp {
        constructor(...args: any[]);
    }
    interface TransformHelp {}
    namespace TransformHelp {
        /** Calculate a BaseData's transform matrix from parent node. */
        function transformFromParent(bone: ccs.BaseData, ...args: any[]): any;
        function nodeToMatrix(node: ccs.BaseData, matrix?: cc.AffineTransform, ...args: any[]): any;
        function matrixToNode(matrix: cc.AffineTransform, node?: ccs.BaseData, ...args: any[]): any;
        function nodeConcat(target: ccs.BaseData, source?: ccs.BaseData, ...args: any[]): any;
        function nodeSub(target: ccs.BaseData, source?: ccs.BaseData, ...args: any[]): any;
        function transformToParent(...args: any[]): any;
        function transformFromParentWithoutScale(...args: any[]): any;
        function transformToParentWithoutScale(...args: any[]): any;
        const helpParentNode: any;
    }
}
