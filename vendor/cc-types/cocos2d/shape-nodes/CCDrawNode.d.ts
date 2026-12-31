// Type declarations for src/cocos2d/shape-nodes/CCDrawNode.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** <p>CCDrawNode                                                <br/> */
    class DrawNode {
        constructor(...args: any[]);
    }
    interface DrawNode extends cc.Node {
        /** Gets the blend func */
        getBlendFunc(...args: any[]): any;
        /** Set the blend func */
        setBlendFunc(blendFunc: any, dst?: any, ...args: any[]): any;
        /** line width setter */
        setLineWidth(width: number, ...args: any[]): any;
        /** line width getter */
        getLineWidth(...args: any[]): number;
        /** draw color setter */
        setDrawColor(color: cc.Color, ...args: any[]): any;
        /** draw color getter */
        getDrawColor(...args: any[]): cc.Color;
        /** <p>The cc.DrawNodeCanvas's constructor. <br/> */
        ctor(...args: any[]): any;
        /** draws a rectangle given the origin and destination point measured in points. */
        drawRect(origin: cc.Point, destination?: cc.Point, fillColor?: cc.Color, lineWidth?: number, lineColor?: cc.Color, ...args: any[]): any;
        /** draws a circle given the center, radius and number of segments. */
        drawCircle(center: cc.Point, radius?: number, angle?: number, segments?: number, drawLineToCenter?: boolean, lineWidth?: number, color?: cc.Color, ...args: any[]): any;
        /** draws a quad bezier path */
        drawQuadBezier(origin: cc.Point, control?: cc.Point, destination?: cc.Point, segments?: number, lineWidth?: number, color?: cc.Color, ...args: any[]): any;
        /** draws a cubic bezier path */
        drawCubicBezier(origin: cc.Point, control1?: cc.Point, control2?: cc.Point, destination?: cc.Point, segments?: number, lineWidth?: number, color?: cc.Color, ...args: any[]): any;
        /** draw a CatmullRom curve */
        drawCatmullRom(points: any[], segments?: number, lineWidth?: number, color?: cc.Color, ...args: any[]): any;
        /** draw a cardinal spline path */
        drawCardinalSpline(config: any[], tension?: number, segments?: number, lineWidth?: number, color?: cc.Color, ...args: any[]): any;
        /** draw a dot at a position, with a given radius and color */
        drawDot(pos: cc.Point, radius?: number, color?: cc.Color, ...args: any[]): any;
        /** draws an array of points. */
        drawDots(points: any[], radius?: number, color?: cc.Color, ...args: any[]): any;
        /** draw a segment with a radius and color */
        drawSegment(from: cc.Point, to?: cc.Point, lineWidth?: number, color?: cc.Color, ...args: any[]): any;
        /** draw a polygon with a fill color and line color without copying the vertex list */
        drawPoly_(verts: any[], fillColor?: cc.Color | null, lineWidth?: number, color?: cc.Color, ...args: any[]): any;
        /** draw a polygon with a fill color and line color, copying the vertex list */
        drawPoly(verts: any[], fillColor?: cc.Color | null, lineWidth?: number, lineColor?: cc.Color, ...args: any[]): any;
        /** Clear the geometry in the node's buffer. */
        clear(...args: any[]): any;
        setLocalBB(rectorX: any, y?: any, width?: any, height?: any, ...args: any[]): any;
    }
    function _DrawNodeElement(...args: any[]): any;
    namespace DrawNode {
        /** Creates a DrawNode
         * @deprecated since v3.0 please use `new cc.DrawNode()` instead. */
        function create(...args: any[]): cc.DrawNode;
        const TYPE_DOT: any;
        const TYPE_SEGMENT: any;
        const TYPE_POLY: any;
    }
}
