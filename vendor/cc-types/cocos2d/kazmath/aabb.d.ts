// Type declarations for src/cocos2d/kazmath/aabb.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    namespace math {
        class AABB {
            constructor(...args: any[]);
        }
        interface AABB {
            /** The max corner of the box */
            min: any;
            /** The min corner of the box */
            max: any;
            /** Returns true if point is in the specified AABB, returns false otherwise. */
            containsPoint(point: cc.math.Vec3, ...args: any[]): any;
            /** Assigns aabb to current AABB object */
            assignFrom(aabb: cc.math.AABB, ...args: any[]): any;
        }
        /** A structure that represents an axis-aligned bounding box. */
        function AABB(...args: any[]): any;
        namespace AABB {
            /** Returns true if point is in the specified AABB, returns */
            function containsPoint(...args: any[]): any;
            /** Assigns pIn to pOut, returns pOut. */
            function assign(...args: any[]): any;
        }
    }
}
