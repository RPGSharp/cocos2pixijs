// Type declarations for src/cocos2d/actions/CCAction.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** Base class for cc.Action objects. */
    class Action {
        constructor(...args: any[]);
    }
    interface Action extends cc.Class {
        /** The target will be set with the 'startWithTarget' method. When the 'stop' method is called, target will be set to nil. */
        target: cc.Node;
        /** The original target of the action. */
        originalTarget: cc.Node;
        /** The tag of the action, can be used to find the action. */
        tag: number;
        /** ********variables************* */
        ctor(...args: any[]): any;
        /** to copy object with deep copy.
         * @deprecated since v3.0 please use .clone */
        copy(...args: any[]): cc.Action;
        /** to copy object with deep copy. */
        clone(...args: any[]): cc.Action;
        /** return true if the action has finished. */
        isDone(...args: any[]): boolean;
        /** called before the action start. It will also set the target. */
        startWithTarget(target: cc.Node, ...args: any[]): any;
        /** called after the action has finished. It will set the 'target' to nil. <br /> */
        stop(...args: any[]): any;
        /** called every frame with it's delta time. <br /> */
        step(dt: number, ...args: any[]): any;
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** get the target. */
        getTarget(...args: any[]): cc.Node;
        /** The action will modify the target properties. */
        setTarget(target: cc.Node, ...args: any[]): any;
        /** get the original target. */
        getOriginalTarget(...args: any[]): cc.Node;
        /** Set the original target, since target can be nil. <br/> */
        setOriginalTarget(originalTarget: cc.Node, ...args: any[]): any;
        /** get tag number. */
        getTag(...args: any[]): number;
        /** set tag number. */
        setTag(tag: number, ...args: any[]): any;
    }
    /** Base class actions that do have a finite time duration. <br/> */
    class FiniteTimeAction {
        constructor(...args: any[]);
    }
    interface FiniteTimeAction extends cc.Action {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. */
        ctor(...args: any[]): any;
        /** get duration of the action. (seconds) */
        getDuration(...args: any[]): number;
        /** set duration of the action. (seconds) */
        setDuration(duration: number, ...args: any[]): any;
        /** Returns a reversed action. <br /> */
        reverse(...args: any[]): cc.Action;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
    }
    /** Changes the speed of an action, making it take longer (speed > 1) */
    class Speed {
        constructor(action: cc.ActionInterval, speed?: number, ...args: any[]);
    }
    interface Speed extends cc.Action {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. */
        ctor(...args: any[]): any;
        /** Gets the current running speed. <br /> */
        getSpeed(...args: any[]): number;
        /** alter the speed of the inner function in runtime. */
        setSpeed(speed: number, ...args: any[]): any;
        /** initializes the action. */
        initWithAction(action: cc.ActionInterval, speed?: number, ...args: any[]): boolean;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
        /** called before the action start. It will also set the target. */
        startWithTarget(target: cc.Node, ...args: any[]): any;
        /** Stop the action. */
        stop(...args: any[]): any;
        /** called every frame with it's delta time. <br /> */
        step(dt: number, ...args: any[]): any;
        /** return true if the action has finished. */
        isDone(...args: any[]): boolean;
        /** returns a reversed action. <br /> */
        reverse(...args: any[]): cc.Speed;
        /** Set inner Action. */
        setInnerAction(action: cc.ActionInterval, ...args: any[]): any;
        /** Get inner Action. */
        getInnerAction(...args: any[]): cc.ActionInterval;
    }
    /** cc.Follow is an action that "follows" a node. */
    class Follow {
        constructor(followedNode: cc.Node, rect?: cc.Rect, ...args: any[]);
    }
    interface Follow extends cc.Action {
        /** world leftBoundary. */
        leftBoundary: number;
        /** world rightBoundary. */
        rightBoundary: number;
        /** world topBoundary. */
        topBoundary: number;
        /** world bottomBoundary. */
        bottomBoundary: number;
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. <br /> */
        ctor(...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
        /** Get whether camera should be limited to certain area. */
        isBoundarySet(...args: any[]): boolean;
        /** alter behavior - turn on/off boundary. */
        setBoudarySet(value: boolean, ...args: any[]): any;
        /** initializes the action with a set boundary. */
        initWithTarget(followedNode: cc.Node, rect?: cc.Rect, ...args: any[]): boolean;
        /** called every frame with it's delta time. <br /> */
        step(dt: number, ...args: any[]): any;
        /** Return true if the action has finished. */
        isDone(...args: any[]): boolean;
        /** Stop the action. */
        stop(...args: any[]): any;
    }
    /** Allocates and initializes the action. */
    function action(...args: any[]): cc.Action;
    /** creates the speed action. */
    function speed(action: cc.ActionInterval, speed?: number, ...args: any[]): cc.Speed;
    /** creates the action with a set boundary. <br/> */
    function follow(followedNode: cc.Node, rect?: cc.Rect, ...args: any[]): any;
    /** Default Action tag */
    const ACTION_TAG_INVALID: number;
    namespace Action {
        /** Please use cc.action instead. <br/>
         * @deprecated since v3.0 please use cc.action() instead. */
        const create: any;
    }
    namespace Speed {
        /** Please use cc.speed instead.
         * @deprecated since v3.0 please use cc.speed() instead. */
        const create: any;
    }
    namespace Follow {
        /** Please use cc.follow instead.
         * @deprecated since v3.0 please cc.follow() instead. */
        const create: any;
    }
}
