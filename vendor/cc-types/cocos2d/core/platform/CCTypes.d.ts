// Type declarations for src/cocos2d/core/platform/CCTypes.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** Color class, please use cc.color() to construct a color */
    class Color {
        constructor(r: number, g?: number, b?: number, a?: number, ...args: any[]);
    }
    interface Color {}
    /** the device accelerometer reports values for each axis in units of g-force */
    class Acceleration {
        constructor(x: number, y?: number, z?: number, timestamp?: number, ...args: any[]);
    }
    interface Acceleration {
        x: any;
        y: any;
        z: any;
        timestamp: any;
    }
    class Vertex2F {
        constructor(x: number, y?: number, arrayBuffer?: any[], offset?: number, ...args: any[]);
    }
    interface Vertex2F {}
    class Vertex3F {
        constructor(x: number, y?: number, z?: number, arrayBuffer?: any[], offset?: number, ...args: any[]);
    }
    interface Vertex3F {}
    class Tex2F {
        constructor(u: number, v?: number, arrayBuffer?: any[], offset?: number, ...args: any[]);
    }
    interface Tex2F {}
    class Quad2 {
        constructor(tl: cc.Vertex2F, tr?: cc.Vertex2F, bl?: cc.Vertex2F, br?: cc.Vertex2F, arrayBuffer?: any[], offset?: number, ...args: any[]);
    }
    interface Quad2 {}
    /** A 3D Quad. 4 * 3 floats */
    class Quad3 {
        constructor(bl: cc.Vertex3F, br?: cc.Vertex3F, tl?: cc.Vertex3F, tr?: cc.Vertex3F, ...args: any[]);
    }
    interface Quad3 {
        bl: any;
        br: any;
        tl: any;
        tr: any;
    }
    class V3F_C4B_T2F {
        constructor(vertices: cc.Vertex3F, colors?: cc.Color, texCoords?: cc.Tex2F, arrayBuffer?: any[], offset?: number, ...args: any[]);
    }
    interface V3F_C4B_T2F {}
    class V3F_C4B_T2F_Quad {
        constructor(tl: cc.V3F_C4B_T2F, bl?: cc.V3F_C4B_T2F, tr?: cc.V3F_C4B_T2F, br?: cc.V3F_C4B_T2F, arrayBuffer?: any[], offset?: number, ...args: any[]);
    }
    interface V3F_C4B_T2F_Quad {}
    class V2F_C4B_T2F {
        constructor(vertices: cc.Vertex2F, colors?: cc.Color, texCoords?: cc.Tex2F, arrayBuffer?: any[], offset?: number, ...args: any[]);
    }
    interface V2F_C4B_T2F {}
    class V2F_C4B_T2F_Triangle {
        constructor(a: cc.V2F_C4B_T2F, b?: cc.V2F_C4B_T2F, c?: cc.V2F_C4B_T2F, arrayBuffer?: any[], offset?: number, ...args: any[]);
    }
    interface V2F_C4B_T2F_Triangle {}
    /** Blend Function used for textures */
    class BlendFunc {
        constructor(src1: number, dst1?: number, ...args: any[]);
    }
    interface BlendFunc {
        src: any;
        dst: any;
    }
    /** Common usage: */
    class FontDefinition {
        constructor(properties: any, ...args: any[]);
    }
    interface FontDefinition {
        /** Web ONLY */
        _getCanvasFontStr(...args: any[]): any;
    }
    class _Dictionary {
        constructor(...args: any[]);
    }
    interface _Dictionary extends cc.Class {
        ctor(...args: any[]): any;
        setObject(value: any, key?: any, ...args: any[]): any;
        objectForKey(key: any, ...args: any[]): any;
        valueForKey(key: any, ...args: any[]): any;
        removeObjectForKey(key: any, ...args: any[]): any;
        removeObjectsForKeys(keys: any, ...args: any[]): any;
        allKeys(...args: any[]): any;
        removeAllObjects(...args: any[]): any;
        count(...args: any[]): any;
    }
    /** Generate a color object based on multiple forms of parameters */
    function color(r: number | string | cc.Color, g?: number, b?: number, a?: number, ...args: any[]): cc.Color;
    /** returns true if both ccColor3B are equal. Otherwise it returns false. */
    function colorEqual(color1: cc.Color, color2?: cc.Color, ...args: any[]): boolean;
    function V3F_C4B_T2F_QuadZero(...args: any[]): cc.V3F_C4B_T2F_Quad;
    function V3F_C4B_T2F_QuadCopy(sourceQuad: cc.V3F_C4B_T2F_Quad, ...args: any[]): cc.V3F_C4B_T2F_Quad;
    function V3F_C4B_T2F_QuadsCopy(sourceQuads: any[], ...args: any[]): any[];
    /** Helper macro that creates an Vertex2F type composed of 2 floats: x, y */
    function vertex2(x: number, y?: number, ...args: any[]): cc.Vertex2F;
    /** Helper macro that creates an Vertex3F type composed of 3 floats: x, y, z */
    function vertex3(x: number, y?: number, z?: number, ...args: any[]): cc.Vertex3F;
    /** Helper macro that creates an Tex2F type: A texcoord composed of 2 floats: u, y */
    function tex2(u: number, v?: number, ...args: any[]): cc.Tex2F;
    function blendFuncDisable(...args: any[]): cc.BlendFunc;
    /** convert a string of color for style to Color. */
    function hexToColor(hex: string, ...args: any[]): cc.Color;
    /** convert Color to a string of color for style. */
    function colorToHex(color: cc.Color, ...args: any[]): string;
    function _WebGLColor(...args: any[]): any;
    /** text alignment : left */
    const TEXT_ALIGNMENT_LEFT: number;
    /** text alignment : center */
    const TEXT_ALIGNMENT_CENTER: number;
    /** text alignment : right */
    const TEXT_ALIGNMENT_RIGHT: number;
    /** text alignment : top */
    const VERTICAL_TEXT_ALIGNMENT_TOP: number;
    /** text alignment : center */
    const VERTICAL_TEXT_ALIGNMENT_CENTER: number;
    /** text alignment : bottom */
    const VERTICAL_TEXT_ALIGNMENT_BOTTOM: number;
    namespace BlendFunc {
        function _disable(...args: any[]): any;
        function _alphaPremultiplied(...args: any[]): any;
        function _alphaNonPremultiplied(...args: any[]): any;
        function _additive(...args: any[]): any;
    }
    namespace Vertex2F {
        const BYTES_PER_ELEMENT: any;
    }
    namespace Vertex3F {
        const BYTES_PER_ELEMENT: any;
    }
    namespace Tex2F {
        const BYTES_PER_ELEMENT: any;
    }
    namespace Quad2 {
        const BYTES_PER_ELEMENT: any;
    }
    namespace Quad3 {
        const BYTES_PER_ELEMENT: any;
    }
    namespace V3F_C4B_T2F {
        const BYTES_PER_ELEMENT: any;
    }
    namespace V3F_C4B_T2F_Quad {
        const BYTES_PER_ELEMENT: any;
    }
    namespace V2F_C4B_T2F {
        const BYTES_PER_ELEMENT: any;
    }
    namespace V2F_C4B_T2F_Triangle {
        const BYTES_PER_ELEMENT: any;
    }
    namespace _WebGLColor {
        const BYTES_PER_ELEMENT: any;
    }
}
