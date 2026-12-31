// Type declarations for src/cocos2d/core/support/CCPointExtension.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** Returns opposite of point. */
    function pNeg(point: cc.Point, ...args: any[]): cc.Point;
    /** Calculates sum of two points. */
    function pAdd(v1: cc.Point, v2?: cc.Point, ...args: any[]): cc.Point;
    /** Calculates difference of two points. */
    function pSub(v1: cc.Point, v2?: cc.Point, ...args: any[]): cc.Point;
    /** Returns point multiplied by given factor. */
    function pMult(point: cc.Point, floatVar?: number, ...args: any[]): cc.Point;
    /** Calculates midpoint between two points. */
    function pMidpoint(v1: cc.Point, v2?: cc.Point, ...args: any[]): cc.Point;
    /** Calculates dot product of two points. */
    function pDot(v1: cc.Point, v2?: cc.Point, ...args: any[]): number;
    /** Calculates cross product of two points. */
    function pCross(v1: cc.Point, v2?: cc.Point, ...args: any[]): number;
    /** Calculates perpendicular of v, rotated 90 degrees counter-clockwise -- cross(v, perp(v)) >= 0 */
    function pPerp(point: cc.Point, ...args: any[]): cc.Point;
    /** Calculates perpendicular of v, rotated 90 degrees clockwise -- cross(v, rperp(v)) <= 0 */
    function pRPerp(point: cc.Point, ...args: any[]): cc.Point;
    /** Calculates the projection of v1 over v2. */
    function pProject(v1: cc.Point, v2?: cc.Point, ...args: any[]): cc.Point;
    /** Rotates two points. */
    function pRotate(v1: cc.Point, v2?: cc.Point, ...args: any[]): cc.Point;
    /** Unrotates two points. */
    function pUnrotate(v1: cc.Point, v2?: cc.Point, ...args: any[]): cc.Point;
    /** Calculates the square length of a cc.Point (not calling sqrt() ) */
    function pLengthSQ(v: cc.Point, ...args: any[]): number;
    /** Calculates the square distance between two points (not calling sqrt() ) */
    function pDistanceSQ(point1: cc.Point, point2?: cc.Point, ...args: any[]): number;
    /** Calculates distance between point an origin */
    function pLength(v: cc.Point, ...args: any[]): number;
    /** Calculates the distance between two points */
    function pDistance(v1: cc.Point, v2?: cc.Point, ...args: any[]): number;
    /** Returns point multiplied to a length of 1. */
    function pNormalize(v: cc.Point, ...args: any[]): cc.Point;
    /** Converts radians to a normalized vector. */
    function pForAngle(a: number, ...args: any[]): cc.Point;
    /** Converts a vector to radians. */
    function pToAngle(v: cc.Point, ...args: any[]): number;
    /** Clamp a value between from and to. */
    function clampf(value: number, min_inclusive?: number, max_inclusive?: number, ...args: any[]): number;
    /** Clamp a point between from and to. */
    function pClamp(p: cc.Point, min_inclusive?: number, max_inclusive?: number, ...args: any[]): cc.Point;
    /** Quickly convert cc.Size to a cc.Point */
    function pFromSize(s: cc.Size, ...args: any[]): cc.Point;
    /** Run a math operation function on each point component <br /> */
    function pCompOp(p: cc.Point, opFunc?: Function, ...args: any[]): cc.Point;
    /** Linear Interpolation between two points a and b */
    function pLerp(a: cc.Point, b?: cc.Point, alpha?: number, ...args: any[]): cc.Point;
    function pFuzzyEqual(a: cc.Point, b?: cc.Point, variance?: number, ...args: any[]): boolean;
    /** Multiplies a nd b components, a.x*b.x, a.y*b.y */
    function pCompMult(a: cc.Point, b?: cc.Point, ...args: any[]): cc.Point;
    function pAngleSigned(a: cc.Point, b?: cc.Point, ...args: any[]): number;
    function pAngle(a: cc.Point, b?: cc.Point, ...args: any[]): number;
    /** Rotates a point counter clockwise by the angle around a pivot */
    function pRotateByAngle(v: cc.Point, pivot?: cc.Point, angle?: number, ...args: any[]): cc.Point;
    /** A general line-line intersection test */
    function pLineIntersect(A: cc.Point, B?: cc.Point, C?: cc.Point, D?: cc.Point, retP?: cc.Point, ...args: any[]): boolean;
    /** ccpSegmentIntersect return YES if Segment A-B intersects with segment C-D. */
    function pSegmentIntersect(A: cc.Point, B?: cc.Point, C?: cc.Point, D?: cc.Point, ...args: any[]): boolean;
    /** ccpIntersectPoint return the intersection point of line A-B, C-D */
    function pIntersectPoint(A: cc.Point, B?: cc.Point, C?: cc.Point, D?: cc.Point, ...args: any[]): cc.Point;
    /** check to see if both points are equal */
    function pSameAs(A: cc.Point, B?: cc.Point, ...args: any[]): boolean;
    /** sets the position of the point to 0 */
    function pZeroIn(v: cc.Point, ...args: any[]): any;
    /** copies the position of one point to another */
    function pIn(v1: cc.Point, v2?: cc.Point, ...args: any[]): any;
    /** multiplies the point with the given factor (inplace) */
    function pMultIn(point: cc.Point, floatVar?: number, ...args: any[]): any;
    /** subtracts one point from another (inplace) */
    function pSubIn(v1: cc.Point, v2?: cc.Point, ...args: any[]): any;
    /** adds one point to another (inplace) */
    function pAddIn(v1: cc.Point, v2?: cc.Point, ...args: any[]): any;
    /** normalizes the point (inplace) */
    function pNormalizeIn(v: cc.Point, ...args: any[]): any;
    /** smallest such that 1.0+FLT_EPSILON != 1.0 */
    const POINT_EPSILON: number;
}
