// Type declarations for src/cocos2d/kazmath/mat3.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    namespace math {
        /** <p> */
        class Matrix3 {
            constructor(mat3?: cc.math.Matrix3, ...args: any[]);
        }
        interface Matrix3 {
            mat: any;
            /** Copy matrix. */
            fill(mat3: cc.math.Matrix3, ...args: any[]): cc.math.Matrix3;
            /** Sets pOut to an identity matrix returns pOut */
            identity(pOut: cc.math.Matrix3, ...args: any[]): cc.math.Matrix3;
        }
        namespace Matrix3 {
            function rotationAxisAngle(...args: any[]): any;
            function createByRotationX(...args: any[]): any;
            function createByRotationY(...args: any[]): any;
            function createByRotationZ(...args: any[]): any;
            function createByRotation(...args: any[]): any;
            function createByScale(...args: any[]): any;
            function createByTranslation(...args: any[]): any;
            function createByQuaternion(...args: any[]): any;
        }
    }
}
