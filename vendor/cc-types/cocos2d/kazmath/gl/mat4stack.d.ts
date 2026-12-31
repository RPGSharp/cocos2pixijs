// Type declarations for src/cocos2d/kazmath/gl/mat4stack.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    function km_mat4_stack_push(...args: any[]): any;
    function km_mat4_stack_pop(...args: any[]): any;
    function km_mat4_stack_release(...args: any[]): any;
    namespace math {
        /** The stack of cc.math.Matrix4 */
        class Matrix4Stack {
            constructor(top?: cc.math.Matrix4, stack?: any[], ...args: any[]);
        }
        interface Matrix4Stack {
            top: any;
            stack: any;
            lastUpdated: any;
        }
    }
}
