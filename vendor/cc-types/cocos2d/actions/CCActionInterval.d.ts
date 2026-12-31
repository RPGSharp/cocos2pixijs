// Type declarations for src/cocos2d/actions/CCActionInterval.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** <p> An interval action is an action that takes place within a certain period of time. <br/> */
    class ActionInterval {
        constructor(d: number, ...args: any[]);
    }
    interface ActionInterval extends cc.FiniteTimeAction {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. */
        ctor(...args: any[]): any;
        /** How many seconds had elapsed since the actions started to run. */
        getElapsed(...args: any[]): number;
        /** Initializes the action. */
        initWithDuration(d: number, ...args: any[]): boolean;
        /** Returns true if the action has finished. */
        isDone(...args: any[]): boolean;
        /** Returns a new clone of the action. */
        clone(...args: any[]): any;
        /** Implementation of ease motion. */
        easing(easeObj: any, ...args: any[]): cc.ActionInterval;
        /** called every frame with it's delta time. <br /> */
        step(dt: number, ...args: any[]): any;
        /** Start this action with target. */
        startWithTarget(target: cc.Node, ...args: any[]): any;
        /** returns a reversed action. <br /> */
        reverse(...args: any[]): cc.Action;
        /** Set amplitude rate. */
        setAmplitudeRate(amp: number, ...args: any[]): any;
        /** Get amplitude rate. */
        getAmplitudeRate(...args: any[]): number;
        /** Changes the speed of an action, making it take longer (speed>1) */
        speed(speed: any, ...args: any[]): cc.Action;
        /** Get this action speed. */
        getSpeed(...args: any[]): number;
        /** Set this action speed. */
        setSpeed(speed: number, ...args: any[]): cc.ActionInterval;
        /** Repeats an action a number of times. */
        repeat(times: any, ...args: any[]): cc.ActionInterval;
        /** Repeats an action for ever.  <br/> */
        repeatForever(...args: any[]): cc.ActionInterval;
    }
    /** Runs actions sequentially, one after another. */
    class Sequence {
        constructor(tempArray: any[] | cc.FiniteTimeAction, ...args: any[]);
    }
    interface Sequence extends cc.ActionInterval {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. <br /> */
        ctor(...args: any[]): any;
        /** Initializes the action <br/> */
        initWithTwoActions(actionOne: cc.FiniteTimeAction, actionTwo?: cc.FiniteTimeAction, ...args: any[]): boolean;
        /** returns a new clone of the action */
        clone(...args: any[]): any;
        /** Start the action with target. */
        startWithTarget(target: cc.Node, ...args: any[]): any;
        /** stop the action. */
        stop(...args: any[]): any;
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** Returns a reversed action. */
        reverse(...args: any[]): any;
    }
    /** Repeats an action a number of times. */
    class Repeat {
        constructor(action: cc.FiniteTimeAction, times?: number, ...args: any[]);
    }
    interface Repeat extends cc.ActionInterval {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. <br /> */
        ctor(...args: any[]): any;
        initWithAction(action: cc.FiniteTimeAction, times?: number, ...args: any[]): boolean;
        /** returns a new clone of the action */
        clone(...args: any[]): any;
        /** Start the action with target. */
        startWithTarget(target: cc.Node, ...args: any[]): any;
        /** stop the action */
        stop(...args: any[]): any;
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** Return true if the action has finished. */
        isDone(...args: any[]): boolean;
        /** returns a reversed action. */
        reverse(...args: any[]): any;
        /** Set inner Action. */
        setInnerAction(action: cc.FiniteTimeAction, ...args: any[]): any;
        /** Get inner Action. */
        getInnerAction(...args: any[]): cc.FiniteTimeAction;
    }
    /** Repeats an action for ever.  <br/> */
    class RepeatForever {
        constructor(action: cc.FiniteTimeAction, ...args: any[]);
    }
    interface RepeatForever extends cc.ActionInterval {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. <br /> */
        ctor(...args: any[]): any;
        initWithAction(action: cc.ActionInterval, ...args: any[]): boolean;
        /** returns a new clone of the action */
        clone(...args: any[]): any;
        /** Start the action with target. */
        startWithTarget(target: cc.Node, ...args: any[]): any;
        /** called every frame with it's delta time. <br /> */
        step(dt?: any, ...args: any[]): any;
        /** Return true if the action has finished. */
        isDone(...args: any[]): boolean;
        /** Returns a reversed action. */
        reverse(...args: any[]): any;
        /** Set inner action. */
        setInnerAction(action: cc.ActionInterval, ...args: any[]): any;
        /** Get inner action. */
        getInnerAction(...args: any[]): cc.ActionInterval;
    }
    /** Spawn a new action immediately */
    class Spawn {
        constructor(...args: any[]);
    }
    interface Spawn extends cc.ActionInterval {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. */
        ctor(...args: any[]): any;
        /** initializes the Spawn action with the 2 actions to spawn */
        initWithTwoActions(action1: cc.FiniteTimeAction, action2?: cc.FiniteTimeAction, ...args: any[]): boolean;
        /** returns a new clone of the action */
        clone(...args: any[]): any;
        /** Start the action with target. */
        startWithTarget(target: cc.Node, ...args: any[]): any;
        /** Stop the action */
        stop(...args: any[]): any;
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** Returns a reversed action. */
        reverse(...args: any[]): any;
    }
    /** Rotates a cc.Node object to a certain angle by modifying it's. */
    class RotateTo {
        constructor(duration: number, deltaAngleX?: number, deltaAngleY?: number, ...args: any[]);
    }
    interface RotateTo extends cc.ActionInterval {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. <br /> */
        ctor(...args: any[]): any;
        /** Initializes the action. */
        initWithDuration(duration?: any, deltaAngleX?: any, deltaAngleY?: any, ...args: any[]): any;
        /** returns a new clone of the action */
        clone(...args: any[]): any;
        /** Start the action with target. */
        startWithTarget(target: cc.Node, ...args: any[]): any;
        /** RotateTo reverse not implemented. */
        reverse(...args: any[]): cc.Action;
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
    }
    /** Rotates a cc.Node object clockwise a number of degrees by modifying it's rotation attribute. */
    class RotateBy {
        constructor(duration: number, deltaAngleX?: number, deltaAngleY?: number, ...args: any[]);
    }
    interface RotateBy extends cc.ActionInterval {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. */
        ctor(...args: any[]): any;
        /** Initializes the action. */
        initWithDuration(duration?: any, deltaAngleX?: any, deltaAngleY?: any, ...args: any[]): any;
        /** returns a new clone of the action */
        clone(...args: any[]): any;
        /** Start the action with target. */
        startWithTarget(target: cc.Node, ...args: any[]): any;
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** Returns a reversed action. */
        reverse(...args: any[]): any;
    }
    /** <p> */
    class MoveBy {
        constructor(duration: number, deltaPos?: cc.Point | number, deltaY?: number, ...args: any[]);
    }
    interface MoveBy extends cc.ActionInterval {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. */
        ctor(...args: any[]): any;
        /** Initializes the action. */
        initWithDuration(duration?: any, position?: any, y?: any, ...args: any[]): any;
        /** returns a new clone of the action */
        clone(...args: any[]): any;
        /** Start the action with target. */
        startWithTarget(target: cc.Node, ...args: any[]): any;
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** MoveTo reverse is not implemented */
        reverse(...args: any[]): any;
    }
    /** Moves a CCNode object to the position x,y. x and y are absolute coordinates by modifying it's position attribute. <br/> */
    class MoveTo {
        constructor(duration: number, position?: cc.Point | number, y?: number, ...args: any[]);
    }
    interface MoveTo extends cc.MoveBy {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. */
        ctor(...args: any[]): any;
        /** Initializes the action. */
        initWithDuration(duration?: any, position?: any, y?: any, ...args: any[]): any;
        /** returns a new clone of the action */
        clone(...args: any[]): any;
        /** Start the action with target. */
        startWithTarget(target: cc.Node, ...args: any[]): any;
    }
    /** Skews a cc.Node object to given angles by modifying it's skewX and skewY attributes */
    class SkewTo {
        constructor(t: number, sx?: number, sy?: number, ...args: any[]);
    }
    interface SkewTo extends cc.ActionInterval {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. */
        ctor(...args: any[]): any;
        /** Initializes the action. */
        initWithDuration(t?: any, sx?: any, sy?: any, ...args: any[]): any;
        /** returns a new clone of the action */
        clone(...args: any[]): any;
        /** Start the action with target. */
        startWithTarget(target: cc.Node, ...args: any[]): any;
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
    }
    /** Skews a cc.Node object by skewX and skewY degrees. */
    class SkewBy {
        constructor(t: number, sx?: number, sy?: number, ...args: any[]);
    }
    interface SkewBy extends cc.SkewTo {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. */
        ctor(...args: any[]): any;
        /** Initializes the action. */
        initWithDuration(t?: any, deltaSkewX?: any, deltaSkewY?: any, ...args: any[]): any;
        /** returns a new clone of the action */
        clone(...args: any[]): any;
        /** Start the action width target. */
        startWithTarget(target: cc.Node, ...args: any[]): any;
        /** Returns a reversed action. */
        reverse(...args: any[]): any;
    }
    /** Moves a cc.Node object simulating a parabolic jump movement by modifying it's position attribute. */
    class JumpBy {
        constructor(duration: number, position?: cc.Point | number, y?: number, height?: number, jumps?: number, ...args: any[]);
    }
    interface JumpBy extends cc.ActionInterval {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. */
        ctor(...args: any[]): any;
        /** Initializes the action. */
        initWithDuration(duration?: any, position?: any, y?: any, height?: any, jumps?: any, ...args: any[]): any;
        /** returns a new clone of the action */
        clone(...args: any[]): any;
        /** Start the action with target. */
        startWithTarget(target: cc.Node, ...args: any[]): any;
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** Returns a reversed action. */
        reverse(...args: any[]): any;
    }
    /** Moves a cc.Node object to a parabolic position simulating a jump movement by modifying it's position attribute. <br /> */
    class JumpTo {
        constructor(duration: number, position?: cc.Point | number, y?: number, height?: number, jumps?: number, ...args: any[]);
    }
    interface JumpTo extends cc.JumpBy {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. */
        ctor(...args: any[]): any;
        /** Initializes the action. */
        initWithDuration(duration?: any, position?: any, y?: any, height?: any, jumps?: any, ...args: any[]): any;
        /** Start the action with target. */
        startWithTarget(target: cc.Node, ...args: any[]): any;
        /** returns a new clone of the action */
        clone(...args: any[]): any;
    }
    /** An action that moves the target with a cubic Bezier curve by a certain distance. */
    class BezierBy {
        constructor(t: number, c?: any[], ...args: any[]);
    }
    interface BezierBy extends cc.ActionInterval {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. */
        ctor(...args: any[]): any;
        /** Initializes the action. */
        initWithDuration(t?: any, c?: any, ...args: any[]): any;
        /** returns a new clone of the action */
        clone(...args: any[]): any;
        /** Start the action with target. */
        startWithTarget(target: cc.Node, ...args: any[]): any;
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** Returns a reversed action. */
        reverse(...args: any[]): any;
    }
    /** An action that moves the target with a cubic Bezier curve to a destination point. */
    class BezierTo {
        constructor(t: number, c?: any[], ...args: any[]);
    }
    interface BezierTo extends cc.BezierBy {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. */
        ctor(...args: any[]): any;
        /** Initializes the action. */
        initWithDuration(t?: any, c?: any, ...args: any[]): any;
        /** returns a new clone of the action */
        clone(...args: any[]): any;
        /** Start the action with target. */
        startWithTarget(target: cc.Node, ...args: any[]): any;
    }
    /** Scales a cc.Node object to a zoom factor by modifying it's scale attribute. */
    class ScaleTo {
        constructor(duration: number, sx?: number, sy?: number, ...args: any[]);
    }
    interface ScaleTo extends cc.ActionInterval {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. */
        ctor(...args: any[]): any;
        /** Initializes the action. */
        initWithDuration(duration?: any, sx?: any, sy?: any, ...args: any[]): any;
        /** returns a new clone of the action */
        clone(...args: any[]): any;
        /** Start the action with target. */
        startWithTarget(target: cc.Node, ...args: any[]): any;
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
    }
    /** Scales a cc.Node object a zoom factor by modifying it's scale attribute. */
    class ScaleBy {
        constructor(...args: any[]);
    }
    interface ScaleBy extends cc.ScaleTo {
        /** Start the action with target. */
        startWithTarget(target: cc.Node, ...args: any[]): any;
        /** Returns a reversed action. */
        reverse(...args: any[]): any;
        /** returns a new clone of the action */
        clone(...args: any[]): any;
    }
    /** Blinks a cc.Node object by modifying it's visible attribute */
    class Blink {
        constructor(duration: number, blinks?: number, ...args: any[]);
    }
    interface Blink extends cc.ActionInterval {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. */
        ctor(...args: any[]): any;
        /** Initializes the action. */
        initWithDuration(duration?: any, blinks?: any, ...args: any[]): any;
        /** returns a new clone of the action */
        clone(...args: any[]): any;
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** Start the action with target. */
        startWithTarget(target: cc.Node, ...args: any[]): any;
        /** stop the action */
        stop(...args: any[]): any;
        /** Returns a reversed action. */
        reverse(...args: any[]): any;
    }
    /** Fades an object that implements the cc.RGBAProtocol protocol. It modifies the opacity from the current value to a custom one. */
    class FadeTo {
        constructor(duration: number, opacity?: number, ...args: any[]);
    }
    interface FadeTo extends cc.ActionInterval {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. */
        ctor(...args: any[]): any;
        /** Initializes the action. */
        initWithDuration(duration?: any, opacity?: any, ...args: any[]): any;
        /** returns a new clone of the action */
        clone(...args: any[]): any;
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(time: number, ...args: any[]): any;
        /** Start this action with target. */
        startWithTarget(target: cc.Node, ...args: any[]): any;
    }
    /** Fades In an object that implements the cc.RGBAProtocol protocol. It modifies the opacity from 0 to 255.<br/> */
    class FadeIn {
        constructor(duration: number, ...args: any[]);
    }
    interface FadeIn extends cc.FadeTo {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. */
        ctor(...args: any[]): any;
        /** Returns a reversed action. */
        reverse(...args: any[]): any;
        /** returns a new clone of the action */
        clone(...args: any[]): any;
        /** Start the action with target. */
        startWithTarget(target: cc.Node, ...args: any[]): any;
    }
    /** Fades Out an object that implements the cc.RGBAProtocol protocol. It modifies the opacity from 255 to 0. */
    class FadeOut {
        constructor(duration: number, ...args: any[]);
    }
    interface FadeOut extends cc.FadeTo {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. */
        ctor(...args: any[]): any;
        /** Returns a reversed action. */
        reverse(...args: any[]): any;
        /** returns a new clone of the action */
        clone(...args: any[]): any;
    }
    /** Tints a cc.Node that implements the cc.NodeRGB protocol from current tint to a custom one. */
    class TintTo {
        constructor(duration: number, red?: number, green?: number, blue?: number, ...args: any[]);
    }
    interface TintTo extends cc.ActionInterval {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. */
        ctor(...args: any[]): any;
        /** Initializes the action. */
        initWithDuration(duration?: any, red?: any, green?: any, blue?: any, ...args: any[]): any;
        /** returns a new clone of the action */
        clone(...args: any[]): any;
        /** Start the action with target. */
        startWithTarget(target: cc.Node, ...args: any[]): any;
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
    }
    /** Tints a cc.Node that implements the cc.NodeRGB protocol from current tint to a custom one. */
    class TintBy {
        constructor(duration: number, deltaRed?: number, deltaGreen?: number, deltaBlue?: number, ...args: any[]);
    }
    interface TintBy extends cc.ActionInterval {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. */
        ctor(...args: any[]): any;
        /** Initializes the action. */
        initWithDuration(duration?: any, deltaRed?: any, deltaGreen?: any, deltaBlue?: any, ...args: any[]): any;
        /** returns a new clone of the action */
        clone(...args: any[]): any;
        /** Start the action with target. */
        startWithTarget(target: cc.Node, ...args: any[]): any;
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** Returns a reversed action. */
        reverse(...args: any[]): any;
    }
    /** Delays the action a certain amount of seconds */
    class DelayTime {
        constructor(...args: any[]);
    }
    interface DelayTime extends cc.ActionInterval {
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** Returns a reversed action. */
        reverse(...args: any[]): any;
        /** returns a new clone of the action */
        clone(...args: any[]): any;
    }
    /** <p> */
    class ReverseTime {
        constructor(action: cc.FiniteTimeAction, ...args: any[]);
    }
    interface ReverseTime extends cc.ActionInterval {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. */
        ctor(...args: any[]): any;
        initWithAction(action: cc.FiniteTimeAction, ...args: any[]): boolean;
        /** returns a new clone of the action */
        clone(...args: any[]): any;
        /** Start the action with target. */
        startWithTarget(target: cc.Node, ...args: any[]): any;
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** Returns a reversed action. */
        reverse(...args: any[]): any;
        /** Stop the action */
        stop(...args: any[]): any;
    }
    /** Animates a sprite given the name of an Animation */
    class Animate {
        constructor(animation: cc.Animation, ...args: any[]);
    }
    interface Animate extends cc.ActionInterval {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. <br /> */
        ctor(...args: any[]): any;
        getAnimation(...args: any[]): cc.Animation;
        setAnimation(animation: cc.Animation, ...args: any[]): any;
        /** Gets the index of sprite frame currently displayed. */
        getCurrentFrameIndex(...args: any[]): number;
        initWithAnimation(animation: cc.Animation, ...args: any[]): boolean;
        /** returns a new clone of the action */
        clone(...args: any[]): any;
        /** Start the action with target. */
        startWithTarget(target?: any, ...args: any[]): any;
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** Returns a reversed action. */
        reverse(...args: any[]): any;
        /** stop the action */
        stop(...args: any[]): any;
    }
    /** <p> */
    class TargetedAction {
        constructor(target: cc.Node, action?: cc.FiniteTimeAction, ...args: any[]);
    }
    interface TargetedAction extends cc.ActionInterval {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. <br /> */
        ctor(...args: any[]): any;
        /** Init an action with the specified action and forced target */
        initWithTarget(target: cc.Node, action?: cc.FiniteTimeAction, ...args: any[]): boolean;
        /** returns a new clone of the action */
        clone(...args: any[]): any;
        /** Start the action with target. */
        startWithTarget(target: cc.Node, ...args: any[]): any;
        /** stop the action */
        stop(...args: any[]): any;
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** return the target that the action will be forced to run with */
        getForcedTarget(...args: any[]): cc.Node;
        /** set the target that the action will be forced to run with */
        setForcedTarget(forcedTarget: cc.Node, ...args: any[]): any;
    }
    /** An interval action is an action that takes place within a certain period of time. */
    function actionInterval(d: number, ...args: any[]): cc.ActionInterval;
    /** helper constructor to create an array of sequenceable actions */
    function sequence(tempArray: any[] | cc.FiniteTimeAction, ...args: any[]): cc.Sequence;
    /** Creates a Repeat action. Times is an unsigned integer between 1 and pow(2,30) */
    function repeat(action: cc.FiniteTimeAction, times?: number, ...args: any[]): cc.Repeat;
    /** Create a acton which repeat forever */
    function repeatForever(action: cc.FiniteTimeAction, ...args: any[]): cc.RepeatForever;
    /** Create a spawn action which runs several actions in parallel. */
    function spawn(tempArray: any[] | cc.FiniteTimeAction, ...args: any[]): cc.Spawn;
    /** Creates a RotateTo action with separate rotation angles. */
    function rotateTo(duration: number, deltaAngleX?: number, deltaAngleY?: number, ...args: any[]): cc.RotateTo;
    /** Rotates a cc.Node object clockwise a number of degrees by modifying it's rotation attribute. */
    function rotateBy(duration: number, deltaAngleX?: number, deltaAngleY?: number, ...args: any[]): cc.RotateBy;
    /** Create the action. */
    function moveBy(duration: number, deltaPos?: cc.Point | number, deltaY?: number, ...args: any[]): cc.MoveBy;
    /** Create new action. */
    function moveTo(duration: number, position?: cc.Point | number, y?: number, ...args: any[]): cc.MoveTo;
    /** Create new action. */
    function skewTo(t: number, sx?: number, sy?: number, ...args: any[]): cc.SkewTo;
    /** Skews a cc.Node object by skewX and skewY degrees. <br /> */
    function skewBy(t: number, sx?: number, sy?: number, ...args: any[]): cc.SkewBy;
    /** Moves a cc.Node object simulating a parabolic jump movement by modifying it's position attribute. */
    function jumpBy(duration: number, position?: cc.Point | number, y?: number, height?: number, jumps?: number, ...args: any[]): cc.JumpBy;
    /** Moves a cc.Node object to a parabolic position simulating a jump movement by modifying it's position attribute. <br /> */
    function jumpTo(duration: number, position?: cc.Point | number, y?: number, height?: number, jumps?: number, ...args: any[]): cc.JumpTo;
    function bezierAt(a: number, b?: number, c?: number, d?: number, t?: number, ...args: any[]): number;
    /** An action that moves the target with a cubic Bezier curve by a certain distance. */
    function bezierBy(t: number, c?: any[], ...args: any[]): cc.BezierBy;
    /** An action that moves the target with a cubic Bezier curve to a destination point. */
    function bezierTo(t: number, c?: any[], ...args: any[]): cc.BezierTo;
    /** Scales a cc.Node object to a zoom factor by modifying it's scale attribute. */
    function scaleTo(duration: number, sx?: number, sy?: number, ...args: any[]): cc.ScaleTo;
    /** Scales a cc.Node object a zoom factor by modifying it's scale attribute. */
    function scaleBy(duration: number, sx?: number, sy?: any, ...args: any[]): cc.ScaleBy;
    /** Blinks a cc.Node object by modifying it's visible attribute. */
    function blink(duration: number, blinks?: any, ...args: any[]): cc.Blink;
    /** Fades an object that implements the cc.RGBAProtocol protocol. It modifies the opacity from the current value to a custom one. */
    function fadeTo(duration: number, opacity?: number, ...args: any[]): cc.FadeTo;
    /** Fades In an object that implements the cc.RGBAProtocol protocol. It modifies the opacity from 0 to 255. */
    function fadeIn(duration: number, ...args: any[]): cc.FadeIn;
    /** Fades Out an object that implements the cc.RGBAProtocol protocol. It modifies the opacity from 255 to 0. */
    function fadeOut(d: number, ...args: any[]): cc.FadeOut;
    /** Tints a cc.Node that implements the cc.NodeRGB protocol from current tint to a custom one. */
    function tintTo(duration: number, red?: number, green?: number, blue?: number, ...args: any[]): cc.TintTo;
    /** Tints a cc.Node that implements the cc.NodeRGB protocol from current tint to a custom one. */
    function tintBy(duration: number, deltaRed?: number, deltaGreen?: number, deltaBlue?: number, ...args: any[]): cc.TintBy;
    /** Delays the action a certain amount of seconds */
    function delayTime(d: number, ...args: any[]): cc.DelayTime;
    /** Executes an action in reverse order, from time=duration to time=0. */
    function reverseTime(action: cc.FiniteTimeAction, ...args: any[]): cc.ReverseTime;
    /** create the animate with animation */
    function animate(animation: cc.Animation, ...args: any[]): cc.Animate;
    /** Create an action with the specified action and forced target */
    function targetedAction(target: cc.Node, action?: cc.FiniteTimeAction, ...args: any[]): cc.TargetedAction;
    namespace Sequence {
        function _actionOneTwo(...args: any[]): any;
        /** Please use cc.sequence instead.
         * @deprecated since v3.0 <br /> Please use cc.sequence instead. */
        const create: any;
    }
    namespace Spawn {
        function _actionOneTwo(...args: any[]): any;
        /** Please use cc.spawn instead.
         * @deprecated since v3.0 <br /> Please use cc.spawn instead. */
        const create: any;
    }
    namespace ActionInterval {
        /** Please use cc.actionInterval instead.
         * @deprecated since v3.0 <br /> Please use cc.actionInterval instead. */
        const create: any;
    }
    namespace Repeat {
        /** Please use cc.repeat instead
         * @deprecated since v3.0 <br /> Please use cc.repeat instead. */
        const create: any;
    }
    namespace RepeatForever {
        /** Please use cc.repeatForever instead
         * @deprecated since v3.0 <br /> Please use cc.repeatForever instead. */
        const create: any;
    }
    namespace RotateTo {
        /** Please use cc.rotateTo instead
         * @deprecated since v3.0 <br /> Please use cc.rotateTo instead. */
        const create: any;
    }
    namespace RotateBy {
        /** Please use cc.rotateBy instead.
         * @deprecated since v3.0 <br /> Please use cc.rotateBy instead. */
        const create: any;
    }
    namespace MoveBy {
        /** Please use cc.moveBy instead.
         * @deprecated since v3.0 please use cc.moveBy instead. */
        const create: any;
    }
    namespace MoveTo {
        /** Please use cc.moveTo instead.
         * @deprecated since v3.0 <br /> Please use cc.moveTo instead. */
        const create: any;
    }
    namespace SkewTo {
        /** Please use cc.skewTo instead.
         * @deprecated since v3.0 <br /> Please use cc.skewTo instead. */
        const create: any;
    }
    namespace SkewBy {
        /** Please use cc.skewBy instead. <br />
         * @deprecated since v3.0 please use cc.skewBy instead. */
        const create: any;
    }
    namespace JumpBy {
        /** Please use cc.jumpBy instead. <br />
         * @deprecated since v3.0 please use cc.jumpBy instead. */
        const create: any;
    }
    namespace JumpTo {
        /** Please use cc.jumpTo instead.
         * @deprecated since v3.0 please use cc.jumpTo instead. */
        const create: any;
    }
    namespace BezierBy {
        /** Please use cc.bezierBy instead.
         * @deprecated since v3.0 please use cc.bezierBy instead. */
        const create: any;
    }
    namespace BezierTo {
        /** Please use cc.bezierTo instead
         * @deprecated since v3.0 please use cc.bezierTo instead. */
        const create: any;
    }
    namespace ScaleTo {
        /** Please use cc.scaleTo instead.
         * @deprecated since v3.0 please use cc.scaleTo instead. */
        const create: any;
    }
    namespace ScaleBy {
        /** Please use cc.scaleBy instead.
         * @deprecated since v3.0 please use cc.scaleBy() instead. */
        const create: any;
    }
    namespace Blink {
        /** Please use cc.blink instead.
         * @deprecated since v3.0 please use cc.blink instead. */
        const create: any;
    }
    namespace FadeTo {
        /** Please use cc.fadeTo instead.
         * @deprecated since v3.0 please use cc.fadeTo instead. */
        const create: any;
    }
    namespace FadeIn {
        /** Please use cc.fadeIn instead.
         * @deprecated since v3.0 please use cc.fadeIn() instead. */
        const create: any;
    }
    namespace FadeOut {
        /** Please use cc.fadeOut instead.
         * @deprecated since v3.0 please use cc.fadeOut instead. */
        const create: any;
    }
    namespace TintTo {
        /** Please use cc.tintTo instead.
         * @deprecated since v3.0 please use cc.tintTo instead. */
        const create: any;
    }
    namespace TintBy {
        /** Please use cc.tintBy instead.
         * @deprecated since v3.0 please use cc.tintBy instead. */
        const create: any;
    }
    namespace DelayTime {
        /** Please use cc.delayTime instead.
         * @deprecated since v3.0 please use cc.delaTime instead. */
        const create: any;
    }
    namespace ReverseTime {
        /** Please use cc.reverseTime instead.
         * @deprecated since v3.0 please use cc.reverseTime instead. */
        const create: any;
    }
    namespace Animate {
        /** Please use cc.animate instead
         * @deprecated since v3.0 please use cc.animate instead. */
        const create: any;
    }
    namespace TargetedAction {
        /** Please use cc.targetedAction instead
         * @deprecated since v3.0 please use cc.targetedAction instead. */
        const create: any;
    }
}
