// Type declarations for src/cocos2d/core/platform/CCMacro.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** <p>
     * @deprecated since v3.0 */
    function swap(x: string, y?: string, ref?: any, ...args: any[]): any;
    /** <p> */
    function lerp(a: number, b?: number, r?: number, ...args: any[]): any;
    /** get a random number from 0 to 0xffffff */
    function rand(...args: any[]): any;
    /** returns a random float between -1 and 1 */
    function randomMinus1To1(...args: any[]): number;
    /** returns a random float between 0 and 1 */
    function random0To1(...args: any[]): number;
    /** converts degrees to radians */
    function degreesToRadians(angle: number, ...args: any[]): number;
    /** converts radians to degrees */
    function radiansToDegrees(angle: number, ...args: any[]): number;
    /** converts radians to degrees */
    function radiansToDegress(angle: number, ...args: any[]): number;
    /** Helpful macro that setups the GL server state, the correct GL program and sets the Model View Projection matrix */
    function nodeDrawSetup(node: cc.Node, ...args: any[]): any;
    /** <p> */
    function enableDefaultGLStates(...args: any[]): any;
    /** <p> */
    function disableDefaultGLStates(...args: any[]): any;
    /** <p> */
    function incrementGLDraws(addNumber: number, ...args: any[]): any;
    /** <p> */
    function contentScaleFactor(...args: any[]): number;
    /** Converts a Point in points to pixels */
    function pointPointsToPixels(points: cc.Point, ...args: any[]): cc.Point;
    /** Converts a Point in pixels to points */
    function pointPixelsToPoints(pixels: cc.Rect, ...args: any[]): cc.Point;
    /** Converts a Size in points to pixels */
    function sizePointsToPixels(sizeInPoints: cc.Size, ...args: any[]): cc.Size;
    /** Converts a size in pixels to points */
    function sizePixelsToPoints(sizeInPixels: cc.Size, ...args: any[]): cc.Size;
    /** Converts a rect in pixels to points */
    function rectPixelsToPoints(pixel: cc.Rect, ...args: any[]): cc.Rect;
    /** Converts a rect in points to pixels */
    function rectPointsToPixels(point: cc.Rect, ...args: any[]): cc.Rect;
    /** Check webgl error.Error will be shown in console if exists. */
    function checkGLErrorDebug(...args: any[]): any;
    /** Verify Array's Type */
    function arrayVerifyType(arr: any[], type?: Function, ...args: any[]): boolean;
    /** Searches for the first occurrence of object and removes it. If object is not found the function has no effect. */
    function arrayRemoveObject(arr: any[], delObj?: any, ...args: any[]): any;
    /** Removes from arr all values in minusArr. For each Value in minusArr, the first matching instance in arr will be removed. */
    function arrayRemoveArray(arr: any[], minusArr?: any[], ...args: any[]): any;
    /** Inserts some objects at index */
    function arrayAppendObjectsToIndex(arr: any[], addObjs?: any[], index?: number, ...args: any[]): any[];
    /** Copy an array's item to a new array (its performance is better than Array.slice) */
    function copyArray(arr: any[], ...args: any[]): any[];
    function _pointPixelsToPointsOut(...args: any[]): any;
    function _sizePixelsToPointsOut(...args: any[]): any;
    const INVALID_INDEX: number;
    /** PI is the ratio of a circle's circumference to its diameter. */
    const PI: number;
    const FLT_MAX: number;
    const FLT_MIN: number;
    const RAD: number;
    const DEG: number;
    /** maximum unsigned int value */
    const UINT_MAX: number;
    const REPEAT_FOREVER: number;
    const FLT_EPSILON: number;
    const ONE: number;
    const ZERO: number;
    const SRC_ALPHA: number;
    const SRC_ALPHA_SATURATE: number;
    const SRC_COLOR: number;
    const DST_ALPHA: number;
    const DST_COLOR: number;
    const ONE_MINUS_SRC_ALPHA: number;
    const ONE_MINUS_SRC_COLOR: number;
    const ONE_MINUS_DST_ALPHA: number;
    const ONE_MINUS_DST_COLOR: number;
    const ONE_MINUS_CONSTANT_ALPHA: number;
    const ONE_MINUS_CONSTANT_COLOR: number;
    /** the constant variable equals gl.LINEAR for texture */
    const LINEAR: number;
    /** the constant variable equals gl.REPEAT for texture */
    const REPEAT: number;
    /** the constant variable equals gl.CLAMP_TO_EDGE for texture */
    const CLAMP_TO_EDGE: number;
    /** the constant variable equals gl.MIRRORED_REPEAT for texture */
    const MIRRORED_REPEAT: number;
    /** default gl blend src function. Compatible with premultiplied alpha images. */
    const BLEND_SRC: number;
    /** default gl blend dst function. Compatible with premultiplied alpha images. */
    const BLEND_DST: number;
    /** Device oriented vertically, home button on the bottom (UIDeviceOrientationPortrait) */
    const ORIENTATION_PORTRAIT: number;
    /** Device oriented horizontally, home button on the right (UIDeviceOrientationLandscapeLeft) */
    const ORIENTATION_LANDSCAPE: number;
    /** Device oriented vertically, home button on the top (UIDeviceOrientationPortraitUpsideDown) */
    const ORIENTATION_AUTO: number;
    /** The limit count for concurrency http request, useful in some mobile browsers */
    const CONCURRENCY_HTTP_REQUEST_COUNT: number;
    /** The maximum vertex count for a single batched draw call. */
    const BATCH_VERTEX_COUNT: number;
    const VERTEX_ATTRIB_FLAG_NONE: number;
    const VERTEX_ATTRIB_FLAG_POSITION: number;
    const VERTEX_ATTRIB_FLAG_COLOR: number;
    const VERTEX_ATTRIB_FLAG_TEX_COORDS: number;
    const VERTEX_ATTRIB_FLAG_POS_COLOR_TEX: number;
    /** GL server side states */
    const GL_ALL: number;
    const VERTEX_ATTRIB_POSITION: number;
    const VERTEX_ATTRIB_COLOR: number;
    const VERTEX_ATTRIB_TEX_COORDS: number;
    const VERTEX_ATTRIB_MAX: number;
    const UNIFORM_PMATRIX: number;
    const UNIFORM_MVMATRIX: number;
    const UNIFORM_MVPMATRIX: number;
    const UNIFORM_TIME: number;
    const UNIFORM_SINTIME: number;
    const UNIFORM_COSTIME: number;
    const UNIFORM_RANDOM01: number;
    const UNIFORM_SAMPLER: number;
    const UNIFORM_MAX: number;
    const SHADER_POSITION_TEXTURECOLOR: string;
    const SHADER_SPRITE_POSITION_TEXTURECOLOR: string;
    const SHADER_SPRITE_POSITION_TEXTURECOLOR_GRAY: string;
    const SHADER_POSITION_TEXTURECOLORALPHATEST: string;
    const SHADER_SPRITE_POSITION_TEXTURECOLORALPHATEST: string;
    const SHADER_POSITION_COLOR: string;
    const SHADER_SPRITE_POSITION_COLOR: string;
    const SHADER_POSITION_TEXTURE: string;
    const SHADER_POSITION_TEXTURE_UCOLOR: string;
    const SHADER_POSITION_TEXTUREA8COLOR: string;
    const SHADER_POSITION_UCOLOR: string;
    const SHADER_POSITION_LENGTHTEXTURECOLOR: string;
    const UNIFORM_PMATRIX_S: string;
    const UNIFORM_MVMATRIX_S: string;
    const UNIFORM_MVPMATRIX_S: string;
    const UNIFORM_TIME_S: string;
    const UNIFORM_SINTIME_S: string;
    const UNIFORM_COSTIME_S: string;
    const UNIFORM_RANDOM01_S: string;
    const UNIFORM_SAMPLER_S: string;
    const UNIFORM_ALPHA_TEST_VALUE_S: string;
    const ATTRIBUTE_NAME_COLOR: string;
    const ATTRIBUTE_NAME_POSITION: string;
    const ATTRIBUTE_NAME_TEX_COORD: string;
    const ATTRIBUTE_NAME_MVMAT: string;
    /** default size for font size */
    const ITEM_SIZE: number;
    /** default tag for current item */
    const CURRENT_ITEM: number;
    /** default tag for zoom action tag */
    const ZOOM_ACTION_TAG: number;
    /** default tag for normal */
    const NORMAL_TAG: number;
    /** default selected tag */
    const SELECTED_TAG: number;
    /** default disabled tag */
    const DISABLE_TAG: number;
}
