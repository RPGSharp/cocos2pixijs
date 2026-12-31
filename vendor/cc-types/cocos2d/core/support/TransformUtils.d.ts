// Type declarations for src/cocos2d/core/support/TransformUtils.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** convert an affine transform object to a kmMat4 object */
    function CGAffineToGL(trans: cc.AffineTransform, mat?: any, ...args: any[]): any;
    /** Convert a kmMat4 object to an affine transform object */
    function GLToCGAffine(mat: any, trans?: cc.AffineTransform, ...args: any[]): any;
}
