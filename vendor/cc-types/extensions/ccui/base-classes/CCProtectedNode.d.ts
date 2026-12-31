// Type declarations for src/extensions/ccui/base-classes/CCProtectedNode.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** A class inhert from cc.Node, use for saving some protected children in other list. */
    class ProtectedNode {
        constructor(...args: any[]);
    }
    interface ProtectedNode extends cc.Node {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. */
        ctor(...args: any[]): any;
        /** <p> */
        addProtectedChild(child: cc.Node, localZOrder?: number, tag?: number, ...args: any[]): any;
        /** Gets a child from the container with its tag */
        getProtectedChildByTag(tag: number, ...args: any[]): cc.Node;
        /** Removes a child from the container. It will also cleanup all running actions depending on the cleanup parameter. */
        removeProtectedChild(child: cc.Node, cleanup?: boolean, ...args: any[]): any;
        /** Removes a child from the container by tag value.                                    <br/> */
        removeProtectedChildByTag(tag: number, cleanup?: boolean, ...args: any[]): any;
        /** Removes all children from the container with a cleanup. */
        removeAllProtectedChildren(...args: any[]): any;
        /** Removes all children from the container, and do a cleanup to all running actions depending on the cleanup parameter. */
        removeAllProtectedChildrenWithCleanup(cleanup?: boolean, ...args: any[]): any;
        /** Reorders a child according to a new z value. */
        reorderProtectedChild(child: cc.Node, localZOrder?: number, ...args: any[]): any;
        /** <p> */
        sortAllProtectedChildren(...args: any[]): any;
        visit(parent?: any, ...args: any[]): any;
    }
    namespace ProtectedNode {
        /** create a cc.ProtectedNode object;
         * @deprecated since v3.0, please use new cc.ProtectedNode() instead. */
        function create(...args: any[]): cc.ProtectedNode;
    }
}
