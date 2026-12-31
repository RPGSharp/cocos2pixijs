// Type declarations for src/cocos2d/kazmath/quaternion.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    namespace math {
        /** The Quaternion class */
        class Quaternion {
            constructor(x?: number | cc.math.Quaternion, y?: number, z?: number, w?: number, ...args: any[]);
        }
        interface Quaternion {
            x: any;
            y: any;
            z: any;
            w: any;
            /** Sets the conjugate of quaternion to self */
            conjugate(quaternion: cc.math.Quaternion, ...args: any[]): any;
            /** Returns the dot product of the current quaternion and parameter quaternion */
            dot(quaternion: any, ...args: any[]): any;
            /** Returns the exponential of the quaternion, this function doesn't implemented. */
            exponential(...args: any[]): cc.math.Quaternion;
            /** Makes the current quaternion an identity quaternion */
            identity(...args: any[]): any;
            /** Inverses the value of current Quaternion */
            inverse(...args: any[]): any;
            /** Returns true if the quaternion is an identity quaternion */
            isIdentity(...args: any[]): any;
            /** Returns the length of the quaternion */
            length(...args: any[]): any;
            /** Returns the length of the quaternion squared (prevents a sqrt) */
            lengthSq(...args: any[]): any;
            /** Uses current quaternion multiplies other quaternion. */
            multiply(quaternion: cc.math.Quaternion, ...args: any[]): cc.math.Quaternion;
            /** Normalizes a quaternion */
            normalize(...args: any[]): cc.math.Quaternion;
            /** Rotates a quaternion around an axis and an angle */
            rotationAxis(axis: cc.math.Vec3, angle?: number, ...args: any[]): any;
            /** Interpolate with other quaternions */
            slerp(quaternion: cc.math.Quaternion, t?: number, ...args: any[]): cc.math.Quaternion;
            /** Get the axis and angle of rotation from a quaternion */
            toAxisAndAngle(...args: any[]): any;
            /** Scale a quaternion */
            scale(scale: number, ...args: any[]): any;
            /** Assign current quaternion value from a quaternion. */
            assignFrom(quaternion: cc.math.Quaternion, ...args: any[]): cc.math.Quaternion;
            /** Adds other quaternion */
            add(quaternion: cc.math.Quaternion, ...args: any[]): cc.math.Quaternion;
            /** Current quaternion multiplies a vec3 */
            multiplyVec3(vec: cc.math.Vec3, ...args: any[]): cc.math.Vec3;
        }
        namespace Quaternion {
            /** Creates a quaternion from a rotation matrix */
            function rotationMatrix(...args: any[]): any;
            /** Create a quaternion from yaw, pitch and roll */
            function rotationYawPitchRoll(...args: any[]): cc.math.Quaternion;
            /** <p> */
            function rotationBetweenVec3(vec1: cc.math.Vec3, vec2?: cc.math.Vec3, fallback?: cc.math.Vec3, ...args: any[]): cc.math.Quaternion;
        }
    }
}
