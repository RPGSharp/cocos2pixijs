// Type declarations for src/cocos2d/core/CCDrawingPrimitivesCanvas.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** Canvas of DrawingPrimitive implement version use for canvasMode */
    class DrawingPrimitiveCanvas {
        constructor(renderContext: CanvasRenderingContext2D, ...args: any[]);
    }
    interface DrawingPrimitiveCanvas extends cc.Class {
        /** Constructor of cc.DrawingPrimitiveCanvas */
        ctor(...args: any[]): any;
        /** draws a point given x and y coordinate measured in points */
        drawPoint(point: cc.Point, size?: number, ...args: any[]): any;
        /** draws an array of points. */
        drawPoints(points: any[], numberOfPoints?: number, size?: number, ...args: any[]): any;
        /** draws a line given the origin and destination point measured in points */
        drawLine(origin: cc.Point, destination?: cc.Point, ...args: any[]): any;
        /** draws a rectangle given the origin and destination point measured in points. */
        drawRect(origin: cc.Point, destination?: cc.Point, ...args: any[]): any;
        /** draws a solid rectangle given the origin and destination point measured in points. */
        drawSolidRect(origin: cc.Point, destination?: cc.Point, color?: cc.Color, ...args: any[]): any;
        /** draws a polygon given a pointer to cc.Point coordinates and the number of vertices measured in points. */
        drawPoly(vertices: any[], numOfVertices?: number, closePolygon?: boolean, fill?: boolean, ...args: any[]): any;
        /** draws a solid polygon given a pointer to CGPoint coordinates, the number of vertices measured in points, and a color. */
        drawSolidPoly(polygons: any[], numberOfPoints?: number, color?: cc.Color, ...args: any[]): any;
        /** draws a circle given the center, radius and number of segments. */
        drawCircle(center: cc.Point, radius?: number, angle?: number, segments?: number, drawLineToCenter?: boolean, ...args: any[]): any;
        /** draws a quad bezier path */
        drawQuadBezier(origin: cc.Point, control?: cc.Point, destination?: cc.Point, segments?: number, ...args: any[]): any;
        /** draws a cubic bezier path */
        drawCubicBezier(origin: cc.Point, control1?: cc.Point, control2?: cc.Point, destination?: cc.Point, segments?: number, ...args: any[]): any;
        /** draw a CatmullRom curve */
        drawCatmullRom(points: any[], segments?: number, ...args: any[]): any;
        /** draw a cardinal spline path */
        drawCardinalSpline(config: any[], tension?: number, segments?: number, ...args: any[]): any;
        /** draw an image */
        drawImage(image: HTMLImageElement | HTMLCanvasElement, sourcePoint?: cc.Point, sourceSize?: cc.Size, destPoint?: cc.Point, destSize?: cc.Size, ...args: any[]): any;
        /** draw a star */
        drawStar(ctx: any, radius?: number, color?: cc.Color, ...args: any[]): any;
        /** draw a color ball */
        drawColorBall(ctx: any, radius?: number, color?: cc.Color, ...args: any[]): any;
        /** fill text */
        fillText(strText: string, x?: number, y?: number, ...args: any[]): any;
        /** set the drawing color with 4 unsigned bytes */
        setDrawColor(r: number, g?: number, b?: number, a?: number, ...args: any[]): any;
        /** set the point size in points. Default 1. */
        setPointSize(pointSize: number, ...args: any[]): any;
        /** set the line width. Default 1. */
        setLineWidth(width: number, ...args: any[]): any;
    }
    const PI2: any;
}
