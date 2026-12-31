// Type declarations for src/cocos2d/kazmath/mat4.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** Sets pOut to an identity matrix returns pOut */
    function kmMat4Identity(...args: any[]): any;
    /** Calculates the inverse of pM and stores the result in pOut. */
    function kmMat4Inverse(...args: any[]): any;
    /** Multiplies pM1 with pM2, stores the result in pOut, returns pOut */
    function kmMat4Multiply(...args: any[]): any;
    /** Assigns the value of pIn to pOut */
    function kmMat4Assign(...args: any[]): any;
    /** Builds a translation matrix. All other elements in the matrix */
    function kmMat4Translation(...args: any[]): any;
    /** Creates a perspective projection matrix in the */
    function kmMat4PerspectiveProjection(...args: any[]): any;
    /** Creates an orthographic projection matrix like glOrtho */
    function kmMat4OrthographicProjection(...args: any[]): any;
    /** Builds a translation matrix in the same way as gluLookAt() */
    function kmMat4LookAt(...args: any[]): any;
    /** Build a rotation matrix from an axis and an angle. Result is stored in pOut. */
    function kmMat4RotationAxisAngle(...args: any[]): any;
    function getMat4MultiplyValue(...args: any[]): any;
    namespace math {
        /** <p> */
        class Matrix4 {
            constructor(mat4?: cc.math.Matrix4, ...args: any[]);
        }
        interface Matrix4 {
            mat: any;
            /** Fills a cc.math.Matrix4 structure with the values from a 16 element array of floats */
            fill(scalarArr: any[], ...args: any[]): any;
            /** Sets matrix to identity value. */
            identity(...args: any[]): cc.math.Matrix4;
            /** Calculates the inverse of current matrix. */
            inverse(...args: any[]): cc.math.Matrix4;
            /** Returns true if current matrix is an identity matrix, false otherwise */
            isIdentity(...args: any[]): any;
            /** transpose the current matrix */
            transpose(...args: any[]): any;
            /** current matrix multiplies with other matrix mat4 */
            multiply(mat4: cc.math.Matrix4, ...args: any[]): cc.math.Matrix4;
            /** Assigns the value of current matrix from mat4 */
            assignFrom(mat4: cc.math.Matrix4, ...args: any[]): cc.math.Matrix4;
            /** Returns true if current matrix equal mat4 (approximately) */
            equals(mat4: cc.math.Matrix4, ...args: any[]): any;
            /** Get the up vector from a matrix. */
            getUpVec3(...args: any[]): any;
            /** Extract the right vector from a 4x4 matrix. */
            getRightVec3(...args: any[]): cc.math.Vec3;
            /** Extract the forward vector from a 4x4 matrix. */
            getForwardVec3(...args: any[]): cc.math.Vec3;
            /** Extract a 3x3 rotation matrix from the input 4x4 transformation. */
            extractRotation(...args: any[]): cc.math.Matrix3;
            /** Take the rotation from a 4x4 transformation matrix, and return it as an axis and an angle (in radians) */
            toAxisAndAngle(...args: any[]): any;
        }
        namespace Matrix4 {
            /** Builds an X-axis rotation matrix and stores it in matrix, returns matrix, if matrix is null, create a new matrix */
            function createByRotationX(radians: number, matrix?: cc.math.Matrix4, ...args: any[]): cc.math.Matrix4;
            /** Builds a rotation matrix using the rotation around the Y-axis, The result is stored in matrix, matrix is returned. */
            function createByRotationY(radians: number, matrix?: cc.math.Matrix4, ...args: any[]): any;
            /** Builds a rotation matrix around the Z-axis. The resulting matrix is stored in matrix. matrix is returned. */
            function createByRotationZ(radians: number, matrix?: cc.math.Matrix4, ...args: any[]): cc.math.Matrix4;
            /** Builds a rotation matrix from pitch, yaw and roll. The resulting matrix is stored in parameter matrix and returns. */
            function createByPitchYawRoll(pitch: number, yaw?: number, roll?: number, matrix?: cc.math.Matrix4, ...args: any[]): cc.math.Matrix4;
            /** Builds a matrix by a quaternion. */
            function createByQuaternion(quaternion: cc.math.Quaternion, matrix?: cc.math.Matrix4, ...args: any[]): cc.math.Matrix4;
            /** Build a 4x4 OpenGL transformation matrix using a 3x3 rotation matrix, and a 3d vector representing a translation. */
            function createByRotationTranslation(rotation: cc.math.Matrix3, translation?: cc.math.Vec3, matrix?: cc.math.Matrix4, ...args: any[]): cc.math.Matrix4;
            /** Builds a scaling matrix */
            function createByScale(x: number, y?: number, z?: number, matrix?: cc.math.Matrix4, ...args: any[]): cc.math.Matrix4;
            /** Builds a translation matrix. */
            function createByTranslation(x: number, y?: number, z?: number, matrix?: cc.math.Matrix4, ...args: any[]): cc.math.Matrix4;
            /** Creates a perspective projection matrix in the same way as gluPerspective */
            function createPerspectiveProjection(fovY: number, aspect?: number, zNear?: number, zFar?: number, ...args: any[]): any;
            /** Creates an orthographic projection matrix like glOrtho */
            function createOrthographicProjection(left: number, right?: number, bottom?: number, top?: number, nearVal?: number, farVal?: number, ...args: any[]): cc.math.Matrix4;
            /** Build a rotation matrix from an axis and an angle. */
            function createByAxisAndAngle(axis: cc.math.Vec3, radians?: number, matrix?: cc.math.Matrix4, ...args: any[]): cc.math.Matrix4;
            function _gaussj(...args: any[]): any;
        }
    }
}
