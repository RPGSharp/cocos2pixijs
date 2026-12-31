// Type declarations for src/cocos2d/core/support/CCVertex.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** converts a line to a polygon */
    function vertexLineToPolygon(points: Float32Array, stroke?: number, vertices?: Float32Array, offset?: number, nuPoints?: number, ...args: any[]): any;
    /** returns whether or not the line intersects */
    function vertexLineIntersect(Ax: number, Ay?: number, Bx?: number, By?: number, Cx?: number, Cy?: number, Dx?: number, Dy?: number, ...args: any[]): any;
    /** returns wheter or not polygon defined by vertex list is clockwise */
    function vertexListIsClockwise(verts: any[], ...args: any[]): boolean;
}
