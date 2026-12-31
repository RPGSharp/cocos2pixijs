// Type declarations for src/cocos2d/core/cocoa/CCAffineTransform.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** <p>cc.AffineTransform class represent an affine transform matrix. It's composed basically by translation, rotation, scale transformations.<br/> */
    class AffineTransform {
        constructor(a: number, b?: number, c?: number, d?: number, tx?: number, ty?: number, ...args: any[]);
    }
    interface AffineTransform {
        a: any;
        b: any;
        c: any;
        d: any;
        tx: any;
        ty: any;
    }
    /** Create a cc.AffineTransform object with all contents in the matrix */
    function affineTransformMake(a: number, b?: number, c?: number, d?: number, tx?: number, ty?: number, ...args: any[]): cc.AffineTransform;
    /** Apply the affine transformation on a point. */
    function pointApplyAffineTransform(point: cc.Point | number, transOrY?: cc.AffineTransform | number, t?: cc.AffineTransform, ...args: any[]): cc.Point;
    /** Apply the affine transformation on a size. */
    function sizeApplyAffineTransform(size: cc.Size, t?: cc.AffineTransform, ...args: any[]): cc.Size;
    /** <p>Create a identity transformation matrix: <br/> */
    function affineTransformMakeIdentity(...args: any[]): cc.AffineTransform;
    /** <p>Create a identity transformation matrix: <br/>
     * @deprecated since v3.0, please use cc.affineTransformMakeIdentity() instead */
    function affineTransformIdentity(...args: any[]): cc.AffineTransform;
    /** Apply the affine transformation on a rect. */
    function rectApplyAffineTransform(rect: cc.Rect, anAffineTransform?: cc.AffineTransform, ...args: any[]): cc.Rect;
    /** Create a new affine transformation with a base transformation matrix and a translation based on it. */
    function affineTransformTranslate(t: cc.AffineTransform, tx?: number, ty?: number, ...args: any[]): cc.AffineTransform;
    /** Create a new affine transformation with a base transformation matrix and a scale based on it. */
    function affineTransformScale(t: cc.AffineTransform, sx?: number, sy?: number, ...args: any[]): cc.AffineTransform;
    /** Create a new affine transformation with a base transformation matrix and a rotation based on it. */
    function affineTransformRotate(aTransform: cc.AffineTransform, anAngle?: number, ...args: any[]): cc.AffineTransform;
    /** Concatenate a transform matrix to another and return the result:<br/> */
    function affineTransformConcat(t1: cc.AffineTransform, t2?: cc.AffineTransform, ...args: any[]): cc.AffineTransform;
    /** Concatenate a transform matrix to another<br/> */
    function affineTransformConcatIn(t1: cc.AffineTransform, t2?: cc.AffineTransform, ...args: any[]): cc.AffineTransform;
    /** Return true if an affine transform equals to another, false otherwise. */
    function affineTransformEqualToTransform(t1: cc.AffineTransform, t2?: cc.AffineTransform, ...args: any[]): boolean;
    /** Get the invert transform of an AffineTransform object */
    function affineTransformInvert(t: cc.AffineTransform, ...args: any[]): cc.AffineTransform;
    function _pointApplyAffineTransform(...args: any[]): any;
    function _rectApplyAffineTransformIn(...args: any[]): any;
    function affineTransformInvertOut(...args: any[]): any;
}
