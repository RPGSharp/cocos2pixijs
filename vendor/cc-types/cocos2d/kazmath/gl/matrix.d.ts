// Type declarations for src/cocos2d/kazmath/gl/matrix.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    function lazyInitialize(...args: any[]): any;
    function kmGLFreeAll(...args: any[]): any;
    function kmGLPushMatrix(...args: any[]): any;
    function kmGLPushMatrixWitMat4(...args: any[]): any;
    function kmGLPopMatrix(...args: any[]): any;
    function kmGLMatrixMode(...args: any[]): any;
    function kmGLLoadIdentity(...args: any[]): any;
    function kmGLLoadMatrix(...args: any[]): any;
    function kmGLMultMatrix(...args: any[]): any;
    function kmGLTranslatef(...args: any[]): any;
    function kmGLRotatef(...args: any[]): any;
    function kmGLScalef(...args: any[]): any;
    function kmGLGetMatrix(...args: any[]): any;
    const modelview_matrix_stack: cc.math.Matrix4Stack;
    const projection_matrix_stack: cc.math.Matrix4Stack;
    const texture_matrix_stack: cc.math.Matrix4Stack;
    const initialized: any;
}
