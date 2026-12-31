// Type declarations for src/cocos2d/actions/CCActionCatmullRom.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** Cardinal Spline path. {@link http://en.wikipedia.org/wiki/Cubic_Hermite_spline#Cardinal_spline} */
    class CardinalSplineTo {
        constructor(duration: number, points?: any[], tension?: number, ...args: any[]);
    }
    interface CardinalSplineTo extends cc.ActionInterval {
        /** Array of control points */
        _points: any;
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. <br /> */
        ctor(...args: any[]): any;
        /** initializes the action with a duration and an array of points */
        initWithDuration(duration?: any, points?: any, tension?: any, ...args: any[]): any;
        /** returns a new clone of the action */
        clone(...args: any[]): any;
        /** called before the action start. It will also set the target. */
        startWithTarget(target: cc.Node, ...args: any[]): any;
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** reverse a new cc.CardinalSplineTo. <br /> */
        reverse(...args: any[]): any;
        /** update position of target */
        updatePosition(newPos: cc.Point, ...args: any[]): any;
        /** Points getter */
        getPoints(...args: any[]): any[];
        /** Points setter */
        setPoints(points: any[], ...args: any[]): any;
    }
    /** Cardinal Spline path. {@link http://en.wikipedia.org/wiki/Cubic_Hermite_spline#Cardinal_spline} */
    class CardinalSplineBy {
        constructor(duration: number, points?: any[], tension?: number, ...args: any[]);
    }
    interface CardinalSplineBy extends cc.CardinalSplineTo {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. <br /> */
        ctor(...args: any[]): any;
        /** called before the action start. It will also set the target. */
        startWithTarget(target: cc.Node, ...args: any[]): any;
        /** reverse a new cc.CardinalSplineBy */
        reverse(...args: any[]): any;
        /** update position of target */
        updatePosition(newPos: cc.Point, ...args: any[]): any;
        /** returns a new clone of the action */
        clone(...args: any[]): any;
    }
    /** An action that moves the target with a CatmullRom curve to a destination point.<br/> */
    class CatmullRomTo {
        constructor(dt: number, points?: any[], ...args: any[]);
    }
    interface CatmullRomTo extends cc.CardinalSplineTo {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. <br /> */
        ctor(...args: any[]): any;
        /** Initializes the action with a duration and an array of points */
        initWithDuration(dt?: any, points?: any, ...args: any[]): any;
        /** returns a new clone of the action */
        clone(...args: any[]): any;
    }
    /** An action that moves the target with a CatmullRom curve by a certain distance.  <br/> */
    class CatmullRomBy {
        constructor(dt: number, points?: any[], ...args: any[]);
    }
    interface CatmullRomBy extends cc.CardinalSplineBy {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. <br /> */
        ctor(...args: any[]): any;
        /** initializes the action with a duration and an array of points */
        initWithDuration(dt?: any, points?: any, ...args: any[]): any;
        /** returns a new clone of the action */
        clone(...args: any[]): any;
    }
    /** Returns the Cardinal Spline position for a given set of control points, tension and time. <br /> */
    function cardinalSplineAt(p0: cc.Point, p1?: cc.Point, p2?: cc.Point, p3?: cc.Point, tension?: number, t?: number, out?: cc.Point, ...args: any[]): cc.Point;
    /** returns a new copy of the array reversed. */
    function reverseControlPoints(...args: any[]): any[];
    /** returns a new clone of the controlPoints */
    function cloneControlPoints(...args: any[]): any[];
    /** returns a point from the array */
    function getControlPointAt(controlPoints: any[], pos?: number, ...args: any[]): any[];
    /** reverse the current control point array inline, without generating a new one <br /> */
    function reverseControlPointsInline(...args: any[]): any;
    /** creates an action with a Cardinal Spline array of points and tension. */
    function cardinalSplineTo(duration: number, points?: any[], tension?: number, ...args: any[]): cc.CardinalSplineTo;
    /** creates an action with a Cardinal Spline array of points and tension. */
    function cardinalSplineBy(duration: number, points?: any[], tension?: number, ...args: any[]): cc.CardinalSplineBy;
    /** creates an action with a Cardinal Spline array of points and tension. */
    function catmullRomTo(dt: number, points?: any[], ...args: any[]): cc.CatmullRomTo;
    /** Creates an action with a Cardinal Spline array of points and tension */
    function catmullRomBy(dt: number, points?: any[], ...args: any[]): cc.CatmullRomBy;
    /** returns a new clone of the controlPoints
     * @deprecated since v3.0 please use cc.cloneControlPoints() instead. */
    const copyControlPoints: any;
    namespace CardinalSplineTo {
        /** Please use cc.cardinalSplineTo instead. <br />
         * @deprecated since v3.0 please use cc.cardinalSplineTo(duration, points, tension) instead. */
        function create(duration: number, points?: any[], tension?: number, ...args: any[]): cc.CardinalSplineTo;
    }
    namespace CardinalSplineBy {
        /** Please use cc.cardinalSplineBy instead.
         * @deprecated since v3.0 please use cc.cardinalSplineBy(duration, points, tension); */
        function create(duration: number, points?: any[], tension?: number, ...args: any[]): cc.CardinalSplineBy;
    }
    namespace CatmullRomTo {
        /** Please use cc.catmullRomTo instead.
         * @deprecated since v3.0 please use cc.catmullRomTo(dt, points) instead. */
        const create: any;
    }
    namespace CatmullRomBy {
        /** Please use cc.catmullRomBy instead
         * @deprecated since v3.0 please cc.catmullRomBy(dt, points) instead. */
        const create: any;
    }
}
