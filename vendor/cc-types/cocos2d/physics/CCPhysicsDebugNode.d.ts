// Type declarations for src/cocos2d/physics/CCPhysicsDebugNode.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** <p>A Node that draws the components of a physics engine.<br/> */
    class PhysicsDebugNode {
        constructor(...args: any[]);
    }
    interface PhysicsDebugNode extends cc.DrawNode {
        /** Physic world space */
        space: any;
        /** constructor of cc.PhysicsDebugNode */
        ctor(...args: any[]): any;
        /** get space */
        getSpace(...args: any[]): any;
        /** set space */
        setSpace(space: any, ...args: any[]): any;
        /** draw */
        draw(context?: any, ...args: any[]): any;
    }
    /** Converts an array of numbers into an array of vectors(x,y) */
    function __convertVerts(...args: any[]): any;
    /** color for body */
    function ColorForBody(body: any, ...args: any[]): any;
    /** draw shape */
    function DrawShape(shape: any, ...args: any[]): any;
    /** draw constraint */
    function DrawConstraint(constraint: any, ...args: any[]): any;
    const CONSTRAINT_COLOR: any;
    namespace PhysicsDebugNode {
        /** Create a debug node for a regular Chipmunk space.
         * @deprecated since v3.0, please use new cc.PhysicsDebugNode(space) */
        function create(space: any, ...args: any[]): cc.PhysicsDebugNode;
    }
}
