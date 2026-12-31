// Type declarations for src/cocos2d/actions/CCActionEase.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** Base class for Easing actions
     * @deprecated true */
    class ActionEase {
        constructor(action: cc.ActionInterval, ...args: any[]);
    }
    interface ActionEase extends cc.ActionInterval {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. <br /> */
        ctor(...args: any[]): any;
        /** initializes the action */
        initWithAction(action: cc.ActionInterval, ...args: any[]): boolean;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
        /** called before the action start. It will also set the target. */
        startWithTarget(target: cc.Node, ...args: any[]): any;
        /** Stop the action. */
        stop(...args: any[]): any;
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** Create new action to original operation effect opposite. <br /> */
        reverse(...args: any[]): any;
        /** Get inner Action. */
        getInnerAction(...args: any[]): cc.ActionInterval;
    }
    /** Base class for Easing actions with rate parameters
     * @deprecated true */
    class EaseRateAction {
        constructor(action: cc.ActionInterval, rate?: number, ...args: any[]);
    }
    interface EaseRateAction extends cc.ActionEase {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. <br /> */
        ctor(...args: any[]): any;
        /** set rate value for the actions */
        setRate(rate: number, ...args: any[]): any;
        /** get rate value for the actions */
        getRate(...args: any[]): number;
        /** Initializes the action with the inner action and the rate parameter */
        initWithAction(action?: any, rate?: any, ...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
        /** Create new action to original operation effect opposite. <br /> */
        reverse(...args: any[]): any;
    }
    /** cc.EaseIn action with a rate. From slow to fast.
     * @deprecated true */
    class EaseIn {
        constructor(...args: any[]);
    }
    interface EaseIn extends cc.EaseRateAction {
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** Create a cc.easeIn action. Opposite with the original motion trajectory. */
        reverse(...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
    }
    /** cc.EaseOut action with a rate. From fast to slow.
     * @deprecated true */
    class EaseOut {
        constructor(...args: any[]);
    }
    interface EaseOut extends cc.EaseRateAction {
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** Create a cc.easeIn action. Opposite with the original motion trajectory. */
        reverse(...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
    }
    /** cc.EaseInOut action with a rate. <br />
     * @deprecated true */
    class EaseInOut {
        constructor(...args: any[]);
    }
    interface EaseInOut extends cc.EaseRateAction {
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
        /** Create a cc.EaseInOut action. Opposite with the original motion trajectory. */
        reverse(...args: any[]): any;
    }
    /** cc.Ease Exponential In. Slow to Fast. <br />
     * @deprecated true */
    class EaseExponentialIn {
        constructor(...args: any[]);
    }
    interface EaseExponentialIn extends cc.ActionEase {
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** Create a cc.EaseExponentialOut action. Opposite with the original motion trajectory. */
        reverse(...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
    }
    /** Ease Exponential Out. <br />
     * @deprecated true */
    class EaseExponentialOut {
        constructor(...args: any[]);
    }
    interface EaseExponentialOut extends cc.ActionEase {
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** Create a cc.EaseExponentialIn action. Opposite with the original motion trajectory. */
        reverse(...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
    }
    /** Ease Exponential InOut. <br />
     * @deprecated true */
    class EaseExponentialInOut {
        constructor(...args: any[]);
    }
    interface EaseExponentialInOut extends cc.ActionEase {
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** Create a cc.EaseExponentialInOut action. Opposite with the original motion trajectory. */
        reverse(...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
    }
    /** Ease Sine In. <br />
     * @deprecated true */
    class EaseSineIn {
        constructor(...args: any[]);
    }
    interface EaseSineIn extends cc.ActionEase {
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** Create a cc.EaseSineOut action. Opposite with the original motion trajectory. */
        reverse(...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
    }
    /** Ease Sine Out. <br />
     * @deprecated true */
    class EaseSineOut {
        constructor(...args: any[]);
    }
    interface EaseSineOut extends cc.ActionEase {
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** Create a cc.EaseSineIn action. Opposite with the original motion trajectory. */
        reverse(...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
    }
    /** Ease Sine InOut. <br />
     * @deprecated true */
    class EaseSineInOut {
        constructor(...args: any[]);
    }
    interface EaseSineInOut extends cc.ActionEase {
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
        /** Create a cc.EaseSineInOut action. Opposite with the original motion trajectory. */
        reverse(...args: any[]): any;
    }
    /** Ease Elastic abstract class.
     * @deprecated true */
    class EaseElastic {
        constructor(action: cc.ActionInterval, period?: number, ...args: any[]);
    }
    interface EaseElastic extends cc.ActionEase {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. <br /> */
        ctor(...args: any[]): any;
        /** get period of the wave in radians. default is 0.3 */
        getPeriod(...args: any[]): number;
        /** set period of the wave in radians. */
        setPeriod(period: number, ...args: any[]): any;
        /** Initializes the action with the inner action and the period in radians (default is 0.3) */
        initWithAction(action?: any, period?: any, ...args: any[]): any;
        /** Create a action. Opposite with the original motion trajectory. <br /> */
        reverse(...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
    }
    /** Ease Elastic In action. <br />
     * @deprecated true */
    class EaseElasticIn {
        constructor(...args: any[]);
    }
    interface EaseElasticIn extends cc.EaseElastic {
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** Create a action. Opposite with the original motion trajectory. */
        reverse(...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
    }
    /** Ease Elastic Out action. <br />
     * @deprecated true */
    class EaseElasticOut {
        constructor(...args: any[]);
    }
    interface EaseElasticOut extends cc.EaseElastic {
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** Create a action. Opposite with the original motion trajectory. */
        reverse(...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
    }
    /** Ease Elastic InOut action. <br />
     * @deprecated true */
    class EaseElasticInOut {
        constructor(...args: any[]);
    }
    interface EaseElasticInOut extends cc.EaseElastic {
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** Create a action. Opposite with the original motion trajectory. */
        reverse(...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
    }
    /** cc.EaseBounce abstract class.
     * @deprecated true */
    class EaseBounce {
        constructor(...args: any[]);
    }
    interface EaseBounce extends cc.ActionEase {
        bounceTime(time1: number, ...args: any[]): number;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
        /** Create a action. Opposite with the original motion trajectory. */
        reverse(...args: any[]): any;
    }
    /** cc.EaseBounceIn action. <br />
     * @deprecated true */
    class EaseBounceIn {
        constructor(...args: any[]);
    }
    interface EaseBounceIn extends cc.EaseBounce {
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** Create a action. Opposite with the original motion trajectory. */
        reverse(...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
    }
    /** cc.EaseBounceOut action. <br />
     * @deprecated true */
    class EaseBounceOut {
        constructor(...args: any[]);
    }
    interface EaseBounceOut extends cc.EaseBounce {
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** Create a action. Opposite with the original motion trajectory. */
        reverse(...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
    }
    /** cc.EaseBounceInOut action. <br />
     * @deprecated true */
    class EaseBounceInOut {
        constructor(...args: any[]);
    }
    interface EaseBounceInOut extends cc.EaseBounce {
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
        /** Create a action. Opposite with the original motion trajectory. */
        reverse(...args: any[]): any;
    }
    /** cc.EaseBackIn action. <br />
     * @deprecated true */
    class EaseBackIn {
        constructor(...args: any[]);
    }
    interface EaseBackIn extends cc.ActionEase {
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** Create a action. Opposite with the original motion trajectory. */
        reverse(...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
    }
    /** cc.EaseBackOut action. <br />
     * @deprecated true */
    class EaseBackOut {
        constructor(...args: any[]);
    }
    interface EaseBackOut extends cc.ActionEase {
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** Create a action. Opposite with the original motion trajectory. */
        reverse(...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
    }
    /** cc.EaseBackInOut action. <br />
     * @deprecated true */
    class EaseBackInOut {
        constructor(...args: any[]);
    }
    interface EaseBackInOut extends cc.ActionEase {
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
        /** Create a action. Opposite with the original motion trajectory. */
        reverse(...args: any[]): any;
    }
    /** cc.EaseBezierAction action. <br />
     * @deprecated true */
    class EaseBezierAction {
        constructor(action: cc.Action, ...args: any[]);
    }
    interface EaseBezierAction extends cc.ActionEase {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. <br /> */
        ctor(...args: any[]): any;
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
        /** Create a action. Opposite with the original motion trajectory. */
        reverse(...args: any[]): any;
        /** Set of 4 reference point */
        setBezierParamer(p0: any, p1?: any, p2?: any, p3?: any, ...args: any[]): any;
    }
    /** cc.EaseQuadraticActionIn action. <br />
     * @deprecated true */
    class EaseQuadraticActionIn {
        constructor(...args: any[]);
    }
    interface EaseQuadraticActionIn extends cc.ActionEase {
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
        /** Create a action. Opposite with the original motion trajectory. */
        reverse(...args: any[]): any;
    }
    /** cc.EaseQuadraticActionIn action. <br />
     * @deprecated true */
    class EaseQuadraticActionOut {
        constructor(...args: any[]);
    }
    interface EaseQuadraticActionOut extends cc.ActionEase {
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
        /** Create a action. Opposite with the original motion trajectory. */
        reverse(...args: any[]): any;
    }
    /** cc.EaseQuadraticActionInOut action. <br />
     * @deprecated true */
    class EaseQuadraticActionInOut {
        constructor(...args: any[]);
    }
    interface EaseQuadraticActionInOut extends cc.ActionEase {
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
        /** Create a action. Opposite with the original motion trajectory. */
        reverse(...args: any[]): any;
    }
    /** cc.EaseQuarticActionIn action. <br />
     * @deprecated true */
    class EaseQuarticActionIn {
        constructor(...args: any[]);
    }
    interface EaseQuarticActionIn extends cc.ActionEase {
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
        /** Create a action. Opposite with the original motion trajectory. */
        reverse(...args: any[]): any;
    }
    /** cc.EaseQuarticActionOut action. <br />
     * @deprecated true */
    class EaseQuarticActionOut {
        constructor(...args: any[]);
    }
    interface EaseQuarticActionOut extends cc.ActionEase {
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
        /** Create a action. Opposite with the original motion trajectory. */
        reverse(...args: any[]): any;
    }
    /** cc.EaseQuarticActionInOut action. <br />
     * @deprecated true */
    class EaseQuarticActionInOut {
        constructor(...args: any[]);
    }
    interface EaseQuarticActionInOut extends cc.ActionEase {
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
        /** Create a action. Opposite with the original motion trajectory. */
        reverse(...args: any[]): any;
    }
    /** cc.EaseQuinticActionIn action. <br />
     * @deprecated true */
    class EaseQuinticActionIn {
        constructor(...args: any[]);
    }
    interface EaseQuinticActionIn extends cc.ActionEase {
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
        /** Create a action. Opposite with the original motion trajectory. */
        reverse(...args: any[]): any;
    }
    /** cc.EaseQuinticActionOut action. <br />
     * @deprecated true */
    class EaseQuinticActionOut {
        constructor(...args: any[]);
    }
    interface EaseQuinticActionOut extends cc.ActionEase {
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
        /** Create a action. Opposite with the original motion trajectory. */
        reverse(...args: any[]): any;
    }
    /** cc.EaseQuinticActionInOut action. <br />
     * @deprecated true */
    class EaseQuinticActionInOut {
        constructor(...args: any[]);
    }
    interface EaseQuinticActionInOut extends cc.ActionEase {
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
        /** Create a action. Opposite with the original motion trajectory. */
        reverse(...args: any[]): any;
    }
    /** cc.EaseCircleActionIn action. <br />
     * @deprecated true */
    class EaseCircleActionIn {
        constructor(...args: any[]);
    }
    interface EaseCircleActionIn extends cc.ActionEase {
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
        /** Create a action. Opposite with the original motion trajectory. */
        reverse(...args: any[]): any;
    }
    /** cc.EaseCircleActionOut action. <br />
     * @deprecated true */
    class EaseCircleActionOut {
        constructor(...args: any[]);
    }
    interface EaseCircleActionOut extends cc.ActionEase {
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
        /** Create a action. Opposite with the original motion trajectory. */
        reverse(...args: any[]): any;
    }
    /** cc.EaseCircleActionInOut action. <br />
     * @deprecated true */
    class EaseCircleActionInOut {
        constructor(...args: any[]);
    }
    interface EaseCircleActionInOut extends cc.ActionEase {
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
        /** Create a action. Opposite with the original motion trajectory. */
        reverse(...args: any[]): any;
    }
    /** cc.EaseCubicActionIn action. <br />
     * @deprecated true */
    class EaseCubicActionIn {
        constructor(...args: any[]);
    }
    interface EaseCubicActionIn extends cc.ActionEase {
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
        /** Create a action. Opposite with the original motion trajectory. */
        reverse(...args: any[]): any;
    }
    /** cc.EaseCubicActionOut action. <br />
     * @deprecated true */
    class EaseCubicActionOut {
        constructor(...args: any[]);
    }
    interface EaseCubicActionOut extends cc.ActionEase {
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
        /** Create a action. Opposite with the original motion trajectory. */
        reverse(...args: any[]): any;
    }
    /** cc.EaseCubicActionInOut action. <br />
     * @deprecated true */
    class EaseCubicActionInOut {
        constructor(...args: any[]);
    }
    interface EaseCubicActionInOut extends cc.ActionEase {
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
        /** Create a action. Opposite with the original motion trajectory. */
        reverse(...args: any[]): any;
    }
    /** creates the action of ActionEase */
    function actionEase(action: cc.ActionInterval, ...args: any[]): cc.ActionEase;
    /** Creates the action with the inner action and the rate parameter. */
    function easeRateAction(action: cc.ActionInterval, rate?: number, ...args: any[]): cc.EaseRateAction;
    /** Creates the action easing object with the rate parameter. <br /> */
    function easeIn(rate: number, ...args: any[]): any;
    /** Creates the action easing object with the rate parameter. <br /> */
    function easeOut(rate: number, ...args: any[]): any;
    /** Creates the action easing object with the rate parameter. <br /> */
    function easeInOut(rate: number, ...args: any[]): any;
    /** Creates the action easing object with the rate parameter. <br /> */
    function easeExponentialIn(...args: any[]): any;
    /** creates the action easing object. <br /> */
    function easeExponentialOut(...args: any[]): any;
    /** creates an EaseExponentialInOut action easing object. <br /> */
    function easeExponentialInOut(...args: any[]): any;
    /** creates an EaseSineIn action. <br /> */
    function easeSineIn(...args: any[]): any;
    /** Creates an EaseSineOut action easing object. <br /> */
    function easeSineOut(...args: any[]): any;
    /** creates the action easing object. <br /> */
    function easeSineInOut(...args: any[]): any;
    /** Creates the action easing obejct with the period in radians (default is 0.3). <br /> */
    function easeElasticIn(period?: number, ...args: any[]): any;
    /** Creates the action easing object with the period in radians (default is 0.3). <br /> */
    function easeElasticOut(period?: number, ...args: any[]): any;
    /** Creates the action easing object with the period in radians (default is 0.3). <br /> */
    function easeElasticInOut(period?: number, ...args: any[]): any;
    /** Creates the action easing object. <br /> */
    function easeBounceIn(...args: any[]): any;
    /** Creates the action easing object. <br /> */
    function easeBounceOut(...args: any[]): any;
    /** Creates the action easing object. <br /> */
    function easeBounceInOut(...args: any[]): any;
    /** Creates the action easing object. <br /> */
    function easeBackIn(...args: any[]): any;
    /** Creates the action easing object. <br /> */
    function easeBackOut(...args: any[]): any;
    /** Creates the action easing object. <br /> */
    function easeBackInOut(...args: any[]): any;
    /** Creates the action easing object. <br /> */
    function easeBezierAction(p0: number, p1?: number, p2?: number, p3?: number, ...args: any[]): any;
    /** Creates the action easing object. <br /> */
    function easeQuadraticActionIn(...args: any[]): any;
    /** Creates the action easing object. <br /> */
    function easeQuadraticActionOut(...args: any[]): any;
    /** Creates the action easing object. <br /> */
    function easeQuadraticActionInOut(...args: any[]): any;
    /** Creates the action easing object. <br /> */
    function easeQuarticActionIn(...args: any[]): any;
    /** Creates the action easing object. <br /> */
    function easeQuarticActionOut(...args: any[]): any;
    /** Creates the action easing object.  <br /> */
    function easeQuarticActionInOut(...args: any[]): any;
    /** Creates the action easing object. <br /> */
    function easeQuinticActionIn(...args: any[]): any;
    /** Creates the action easing object. <br /> */
    function easeQuinticActionOut(...args: any[]): any;
    /** Creates the action easing object. <br /> */
    function easeQuinticActionInOut(...args: any[]): any;
    /** Creates the action easing object. <br /> */
    function easeCircleActionIn(...args: any[]): any;
    /** Creates the action easing object. <br /> */
    function easeCircleActionOut(...args: any[]): any;
    /** Creates the action easing object. <br /> */
    function easeCircleActionInOut(...args: any[]): any;
    /** Creates the action easing object. <br /> */
    function easeCubicActionIn(...args: any[]): any;
    /** Creates the action easing object. <br /> */
    function easeCubicActionOut(...args: any[]): any;
    /** Creates the action easing object. <br /> */
    function easeCubicActionInOut(...args: any[]): any;
    function _bounceTime(...args: any[]): any;
    const _easeExponentialInObj: any;
    const _easeExponentialOutObj: any;
    const _easeExponentialInOutObj: any;
    const _easeSineInObj: any;
    const _easeSineOutObj: any;
    const _easeSineInOutObj: any;
    const _easeElasticInObj: any;
    const _easeElasticOutObj: any;
    const _easeBounceInObj: any;
    const _easeBounceOutObj: any;
    const _easeBounceInOutObj: any;
    const _easeBackInObj: any;
    const _easeBackOutObj: any;
    const _easeBackInOutObj: any;
    const _easeQuadraticActionIn: any;
    const _easeQuadraticActionOut: any;
    const _easeQuadraticActionInOut: any;
    const _easeQuarticActionIn: any;
    const _easeQuarticActionOut: any;
    const _easeQuarticActionInOut: any;
    const _easeQuinticActionIn: any;
    const _easeQuinticActionOut: any;
    const _easeQuinticActionInOut: any;
    const _easeCircleActionIn: any;
    const _easeCircleActionOut: any;
    const _easeCircleActionInOut: any;
    const _easeCubicActionIn: any;
    const _easeCubicActionOut: any;
    const _easeCubicActionInOut: any;
    namespace EaseIn {
        /** Creates the action with the inner action and the rate parameter. <br />
         * @deprecated since v3.0 <br /> Please use action.easing(cc.easeIn(3)) */
        function create(action: cc.ActionInterval, rate?: number, ...args: any[]): cc.EaseIn;
    }
    namespace EaseOut {
        /** Creates the action with the inner action and the rate parameter. <br />
         * @deprecated since v3.0 <br /> Please use cc.easeOut instead. */
        function create(action: cc.ActionInterval, rate?: number, ...args: any[]): cc.EaseOut;
    }
    namespace EaseInOut {
        /** Creates the action with the inner action and the rate parameter.
         * @deprecated since v3.0 <br /> Please use action.easing(cc.easeInOut(3.0)) */
        function create(action: cc.ActionInterval, rate?: number, ...args: any[]): cc.EaseInOut;
    }
    namespace EaseExponentialIn {
        /** Creates the action easing object with the rate parameter. <br />
         * @deprecated since v3.0 <br /> Please use action.easing(cc.easeExponentialIn()) */
        function create(action: cc.ActionInterval, ...args: any[]): cc.EaseExponentialIn;
    }
    namespace EaseExponentialOut {
        /** Creates the action easing object with the rate parameter. <br />
         * @deprecated since v3.0 <br /> Please use action.easing(cc.easeExponentialOut()) */
        function create(action: cc.ActionInterval, ...args: any[]): any;
    }
    namespace EaseExponentialInOut {
        /** creates an EaseExponentialInOut action. <br />
         * @deprecated since v3.0 <br /> Please use action.easing(cc.easeExponentialInOut) */
        function create(action: cc.ActionInterval, ...args: any[]): cc.EaseExponentialInOut;
    }
    namespace EaseSineIn {
        /** creates an EaseSineIn action. <br />
         * @deprecated since v3.0 <br /> Please use action.easing(cc.easeSineIn()) */
        function create(action: cc.ActionInterval, ...args: any[]): cc.EaseSineIn;
    }
    namespace EaseSineOut {
        /** Creates an EaseSineOut action. <br />
         * @deprecated since v3.0 <br /> Please use action.easing(cc.easeSineOut()) */
        function create(action: cc.ActionInterval, ...args: any[]): cc.EaseSineOut;
    }
    namespace EaseSineInOut {
        /** Creates the action. <br />
         * @deprecated since v3.0 <br /> Please use action.easing(cc.easeSineInOut()) */
        function create(action: cc.ActionInterval, ...args: any[]): cc.EaseSineInOut;
    }
    namespace EaseElastic {
        /** Creates the action with the inner action and the period in radians (default is 0.3).
         * @deprecated since v3.0 Does not recommend the use of the base object. */
        function create(action: cc.ActionInterval, period?: number, ...args: any[]): cc.EaseElastic;
    }
    namespace EaseElasticIn {
        /** Creates the action with the inner action and the period in radians (default is 0.3). <br />
         * @deprecated since v3.0 <br /> Please use action.easing(cc.easeElasticIn(period)) */
        function create(action: cc.ActionInterval, period?: number, ...args: any[]): cc.EaseElasticIn;
    }
    namespace EaseElasticOut {
        /** Creates the action with the inner action and the period in radians (default is 0.3). <br />
         * @deprecated since v3.0 <br /> Please use action.easing(cc.easeElasticOut(period)) */
        function create(action: cc.ActionInterval, period?: number, ...args: any[]): cc.EaseElasticOut;
    }
    namespace EaseElasticInOut {
        /** Creates the action with the inner action and the period in radians (default is 0.3). <br />
         * @deprecated since v3.0 <br /> Please use action.easing(cc.easeElasticInOut(period)) */
        function create(action: cc.ActionInterval, period?: number, ...args: any[]): cc.EaseElasticInOut;
    }
    namespace EaseBounce {
        /** Creates an ease bounce action.
         * @deprecated since v3.0 Does not recommend the use of the base object. */
        function create(action: cc.ActionInterval, ...args: any[]): cc.EaseBounce;
    }
    namespace EaseBounceIn {
        /** Creates the action. <br />
         * @deprecated since v3.0 <br /> Please use action.easing(cc.easeBounceIn()) */
        function create(action: cc.ActionInterval, ...args: any[]): cc.EaseBounceIn;
    }
    namespace EaseBounceOut {
        /** Creates the action. <br />
         * @deprecated since v3.0 please use action.easing(cc.easeBounceOut()) */
        function create(action: cc.ActionInterval, ...args: any[]): cc.EaseBounceOut;
    }
    namespace EaseBounceInOut {
        /** Creates the action. <br />
         * @deprecated since v3.0 <br /> Please use action.easing(cc.easeBounceInOut()) */
        function create(action: cc.ActionInterval, ...args: any[]): cc.EaseBounceInOut;
    }
    namespace EaseBackIn {
        /** Creates the cc.EaseBackIn. <br />
         * @deprecated since v3.0 <br /> Please use action.easing(cc.easeBackIn()) */
        function create(action: cc.ActionInterval, ...args: any[]): cc.EaseBackIn;
    }
    namespace EaseBackOut {
        /** Creates the action. <br />
         * @deprecated since v3.0 <br /> Please use action.easing(cc.easeBackOut()); */
        function create(action: cc.ActionInterval, ...args: any[]): cc.EaseBackOut;
    }
    namespace EaseBackInOut {
        /** Creates the action. <br />
         * @deprecated since v3.0 <br /> Please use action.easing(cc.easeBackInOut()) */
        function create(action: cc.ActionInterval, ...args: any[]): cc.EaseBackInOut;
    }
    namespace EaseBezierAction {
        /** Creates the action. <br />
         * @deprecated since v3.0 <br /> Please use action.easing(cc.easeBezierAction()) */
        function create(...args: any[]): cc.EaseBezierAction;
    }
    namespace EaseQuadraticActionIn {
        /** Creates the cc.EaseQuadRaticActionIn. <br />
         * @deprecated since v3.0 <br /> Please use action.easing(cc.easeQuadraticAction()) */
        function create(...args: any[]): cc.EaseQuadraticActionIn;
    }
    namespace EaseQuadraticActionOut {
        /** Creates the action. <br />
         * @deprecated since v3.0 <br /> Please use action.easing(cc.easeQuadraticActionOut()) */
        function create(...args: any[]): cc.EaseQuadraticActionOut;
    }
    namespace EaseQuadraticActionInOut {
        /** Creates the action. <br />
         * @deprecated since v3.0 <br /> Please use action.easing(cc.easeQuadraticActionInOut()) */
        function create(...args: any[]): cc.EaseQuadraticActionInOut;
    }
    namespace EaseQuarticActionIn {
        /** Creates the action. <br />
         * @deprecated since v3.0 <br /> Please use action.easing(cc.easeQuarticActionIn()); */
        function create(...args: any[]): cc.EaseQuarticActionIn;
    }
    namespace EaseQuarticActionOut {
        /** Creates the action. <br />
         * @deprecated since v3.0 <br /> Please use action.easing(cc.QuarticActionOut()); */
        function create(...args: any[]): cc.EaseQuarticActionOut;
    }
    namespace EaseQuarticActionInOut {
        /** Creates the action.  <br />
         * @deprecated since v3.0 <br /> Please use action.easing(cc.easeQuarticActionInOut()); */
        function create(...args: any[]): cc.EaseQuarticActionInOut;
    }
    namespace EaseQuinticActionIn {
        /** Creates the action. <br />
         * @deprecated since v3.0 <br /> Please use action.easing(cc.easeQuinticActionIn()); */
        function create(...args: any[]): cc.EaseQuinticActionIn;
    }
    namespace EaseQuinticActionOut {
        /** Creates the action. <br />
         * @deprecated since v3.0 <br /> Please use action.easing(cc.easeQuadraticActionOut()); */
        function create(...args: any[]): cc.EaseQuinticActionOut;
    }
    namespace EaseQuinticActionInOut {
        /** Creates the action. <br />
         * @deprecated since v3.0 <br /> Please use action.easing(cc.easeQuinticActionInOut()); */
        function create(...args: any[]): cc.EaseQuinticActionInOut;
    }
    namespace EaseCircleActionIn {
        /** Creates the action. <br />
         * @deprecated since v3.0 <br /> Please use action.easing(cc.easeCircleActionIn()); */
        function create(...args: any[]): cc.EaseCircleActionIn;
    }
    namespace EaseCircleActionOut {
        /** Creates the action. <br />
         * @deprecated since v3.0 <br /> Please use action.easing(cc.easeCircleActionOut()); */
        function create(...args: any[]): cc.EaseCircleActionOut;
    }
    namespace EaseCircleActionInOut {
        /** Creates the action. <br />
         * @deprecated since v3.0 <br /> Please use action.easing(cc.easeCircleActionInOut()); */
        function create(...args: any[]): cc.EaseCircleActionInOut;
    }
    namespace EaseCubicActionIn {
        /** Creates the action. <br />
         * @deprecated since v3.0 <br /> action.easing(cc.easeCubicActionIn()); */
        function create(...args: any[]): cc.EaseCubicActionIn;
    }
    namespace EaseCubicActionOut {
        /** Creates the action. <br />
         * @deprecated since v3.0 <br /> Please use action.easing(cc.easeCubicActionOut()); */
        function create(...args: any[]): cc.EaseCubicActionOut;
    }
    namespace EaseCubicActionInOut {
        /** Creates the action. <br />
         * @deprecated since v3.0 <br /> Please use action.easing(cc.easeCubicActionInOut()); */
        function create(...args: any[]): cc.EaseCubicActionInOut;
    }
    namespace ActionEase {
        /** Please use cc.actionEase instead
         * @deprecated since v3.0 please use cc.actionEase(action) instead. */
        const create: any;
    }
    namespace EaseRateAction {
        /** Please use cc.easeRateAction instead. <br />
         * @deprecated since v3.0 please use cc.easeRateAction(action, rate) */
        const create: any;
    }
}
