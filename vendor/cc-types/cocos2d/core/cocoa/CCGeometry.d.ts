// Type declarations for src/cocos2d/core/cocoa/CCGeometry.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** cc.Point is the class for point object, please do not use its constructor to create points, use cc.p() alias function instead. */
    class Point {
        constructor(x: number, y?: number, ...args: any[]);
    }
    interface Point {
        x: number;
        y: number;
    }
    /** cc.Size is the class for size object, please do not use its constructor to create sizes, use cc.size() alias function instead. */
    class Size {
        constructor(width: number, height?: number, ...args: any[]);
    }
    interface Size {
        width: number;
        height: number;
    }
    /** cc.Rect is the class for rect object, please do not use its constructor to create rects, use cc.rect() alias function instead. */
    class Rect {
        constructor(x: number, y?: number, width?: number, height?: number, ...args: any[]);
    }
    interface Rect {
        x: number;
        y: number;
        width: number;
        height: number;
    }
    /** Helper function that creates a cc.Point. */
    function p(x: number | cc.Point, y?: number, ...args: any[]): cc.Point;
    /** Check whether a point's value equals to another */
    function pointEqualToPoint(point1: cc.Point, point2?: cc.Point, ...args: any[]): boolean;
    /** Helper function that creates a cc.Size. */
    function size(w: number | cc.Size, h?: number, ...args: any[]): cc.Size;
    /** Check whether a point's value equals to another */
    function sizeEqualToSize(size1: cc.Size, size2?: cc.Size, ...args: any[]): boolean;
    /** Helper function that creates a cc.Rect. */
    function rect(x: number | cc.Rect, y?: number, w?: number, h?: number, ...args: any[]): cc.Rect;
    /** Check whether a rect's value equals to another */
    function rectEqualToRect(rect1: cc.Rect, rect2?: cc.Rect, ...args: any[]): boolean;
    /** Check whether the rect1 contains rect2 */
    function rectContainsRect(rect1: cc.Rect, rect2?: cc.Rect, ...args: any[]): boolean;
    /** Returns the rightmost x-value of a rect */
    function rectGetMaxX(rect: cc.Rect, ...args: any[]): number;
    /** Return the midpoint x-value of a rect */
    function rectGetMidX(rect: cc.Rect, ...args: any[]): number;
    /** Returns the leftmost x-value of a rect */
    function rectGetMinX(rect: cc.Rect, ...args: any[]): number;
    /** Return the topmost y-value of a rect */
    function rectGetMaxY(rect: cc.Rect, ...args: any[]): number;
    /** Return the midpoint y-value of `rect' */
    function rectGetMidY(rect: cc.Rect, ...args: any[]): number;
    /** Return the bottommost y-value of a rect */
    function rectGetMinY(rect: cc.Rect, ...args: any[]): number;
    /** Check whether a rect contains a point */
    function rectContainsPoint(rect: cc.Rect, point?: cc.Point, ...args: any[]): boolean;
    /** Check whether a rect intersect with another */
    function rectIntersectsRect(rectA: cc.Rect, rectB?: cc.Rect, ...args: any[]): boolean;
    /** Check whether a rect overlaps another */
    function rectOverlapsRect(rectA: cc.Rect, rectB?: cc.Rect, ...args: any[]): boolean;
    /** Returns the smallest rectangle that contains the two source rectangles. */
    function rectUnion(rectA: cc.Rect, rectB?: cc.Rect, ...args: any[]): cc.Rect;
    /** Returns the overlapping portion of 2 rectangles */
    function rectIntersection(rectA: cc.Rect, rectB?: cc.Rect, ...args: any[]): cc.Rect;
    function _rectEqualToZero(...args: any[]): any;
}
