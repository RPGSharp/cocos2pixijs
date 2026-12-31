// Type declarations for src/cocos2d/parallax/CCParallaxNode.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** Parallax Object. <br /> */
    class PointObject {
        constructor(...args: any[]);
    }
    interface PointObject extends cc.Class {
        /** Gets the ratio. */
        getRatio(...args: any[]): cc.Point;
        /** Set the ratio. */
        setRatio(value: cc.Point, ...args: any[]): any;
        /** Gets the offset. */
        getOffset(...args: any[]): cc.Point;
        /** Set the offset. */
        setOffset(value: cc.Point, ...args: any[]): any;
        /** Gets the child. */
        getChild(...args: any[]): cc.Node;
        /** Set the child. */
        setChild(value: cc.Node, ...args: any[]): any;
        /** initializes cc.PointObject */
        initWithCCPoint(ratio: cc.Point, offset?: cc.Point, ...args: any[]): boolean;
        ctor(...args: any[]): any;
    }
    /** <p>cc.ParallaxNode: A node that simulates a parallax scroller<br /> */
    class ParallaxNode {
        constructor(...args: any[]);
    }
    interface ParallaxNode extends cc.Node {
        /** Parallax nodes array */
        parallaxArray: any[];
        /** Gets the parallax array. */
        getParallaxArray(...args: any[]): any[];
        /** Set parallax array. */
        setParallaxArray(value: any[], ...args: any[]): any;
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. */
        ctor(...args: any[]): any;
        /** Adds a child to the container with a z-order, a parallax ratio and a position offset */
        addChild(child?: any, z?: any, ratio?: any, offset?: any, ...args: any[]): any;
        /** Remove Child */
        removeChild(child: cc.Node, cleanup?: boolean, ...args: any[]): any;
        /** Remove all children with cleanup */
        removeAllChildren(cleanup?: boolean, ...args: any[]): any;
    }
    namespace PointObject {
        /** Create a object to stored parallax data.
         * @deprecated since v3.0 please use new cc.PointObject() instead. */
        function create(ratio: cc.Point, offset?: cc.Point, ...args: any[]): cc.PointObject;
    }
    namespace ParallaxNode {
        /** Create new parallax node.
         * @deprecated since v3.0 please use new cc.ParallaxNode() instead. */
        function create(...args: any[]): cc.ParallaxNode;
    }
}
