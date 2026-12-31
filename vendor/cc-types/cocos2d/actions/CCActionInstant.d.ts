// Type declarations for src/cocos2d/actions/CCActionInstant.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** Instant actions are immediate actions. They don't have a duration like. */
    class ActionInstant {
        constructor(...args: any[]);
    }
    interface ActionInstant extends cc.FiniteTimeAction {
        /** return true if the action has finished. */
        isDone(...args: any[]): boolean;
        /** called every frame with it's delta time. <br /> */
        step(dt: number, ...args: any[]): any;
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** returns a reversed action. <br /> */
        reverse(...args: any[]): cc.Action;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
    }
    /** Show the node. */
    class Show {
        constructor(...args: any[]);
    }
    interface Show extends cc.ActionInstant {
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** returns a reversed action. <br /> */
        reverse(...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
    }
    /** Hide the node. */
    class Hide {
        constructor(...args: any[]);
    }
    interface Hide extends cc.ActionInstant {
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** returns a reversed action. <br /> */
        reverse(...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
    }
    /** Toggles the visibility of a node. */
    class ToggleVisibility {
        constructor(...args: any[]);
    }
    interface ToggleVisibility extends cc.ActionInstant {
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** returns a reversed action. */
        reverse(...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
    }
    /** Delete self in the next frame. */
    class RemoveSelf {
        constructor(isNeedCleanUp?: boolean, ...args: any[]);
    }
    interface RemoveSelf extends cc.ActionInstant {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. <br /> */
        ctor(...args: any[]): any;
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** Initialization of the node, please do not call this function by yourself, you should pass the parameters to constructor to initialize it . */
        init(isNeedCleanUp: any, ...args: any[]): any;
        /** returns a reversed action. */
        reverse(...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
    }
    /** Flips the sprite horizontally. */
    class FlipX {
        constructor(flip: boolean, ...args: any[]);
    }
    interface FlipX extends cc.ActionInstant {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. <br /> */
        ctor(...args: any[]): any;
        /** initializes the action with a set flipX. */
        initWithFlipX(flip: boolean, ...args: any[]): boolean;
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** returns a reversed action. */
        reverse(...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
    }
    /** Flips the sprite vertically */
    class FlipY {
        constructor(flip: boolean, ...args: any[]);
    }
    interface FlipY extends cc.ActionInstant {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. <br /> */
        ctor(...args: any[]): any;
        /** initializes the action with a set flipY. */
        initWithFlipY(flip: boolean, ...args: any[]): boolean;
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** returns a reversed action. */
        reverse(...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
    }
    /** Places the node in a certain position */
    class Place {
        constructor(pos: cc.Point | number, y?: number, ...args: any[]);
    }
    interface Place extends cc.ActionInstant {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. <br /> */
        ctor(...args: any[]): any;
        /** Initializes a Place action with a position */
        initWithPosition(x: any, y?: any, ...args: any[]): boolean;
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
    }
    /** Calls a 'callback'. */
    class CallFunc {
        constructor(selector: Function, selectorTarget?: any, data?: any, ...args: any[]);
    }
    interface CallFunc extends cc.ActionInstant {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. <br /> */
        ctor(...args: any[]): any;
        /** Initializes the action with a function or function and its target */
        initWithFunction(selector: Function, selectorTarget?: any, data?: any, ...args: any[]): boolean;
        /** execute the function. */
        execute(...args: any[]): any;
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** Get selectorTarget. */
        getTargetCallback(...args: any[]): any;
        /** Set selectorTarget. */
        setTargetCallback(sel: any, ...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
    }
    /** Show the Node. */
    function show(...args: any[]): cc.Show;
    /** Hide the node. */
    function hide(...args: any[]): cc.Hide;
    /** Toggles the visibility of a node. */
    function toggleVisibility(...args: any[]): cc.ToggleVisibility;
    /** Create a RemoveSelf object with a flag indicate whether the target should be cleaned up while removing. */
    function removeSelf(isNeedCleanUp?: boolean, ...args: any[]): cc.RemoveSelf;
    /** Create a FlipX action to flip or unflip the target. */
    function flipX(flip: boolean, ...args: any[]): cc.FlipX;
    /** Create a FlipY action to flip or unflip the target. */
    function flipY(flip: boolean, ...args: any[]): cc.FlipY;
    /** Creates a Place action with a position. */
    function place(pos: cc.Point | number, y?: number, ...args: any[]): cc.Place;
    /** Creates the action with the callback */
    function callFunc(selector: Function, selectorTarget?: any, data?: any, ...args: any[]): cc.CallFunc;
    namespace Show {
        /** Show the Node. Please use cc.show instead.
         * @deprecated since v3.0 <br /> Please use cc.show instead. */
        const create: any;
    }
    namespace Hide {
        /** Hide the node. Please use cc.hide instead.
         * @deprecated since v3.0 <br /> Please use cc.hide instead. */
        const create: any;
    }
    namespace ToggleVisibility {
        /** Toggles the visibility of a node. Please use cc.toggleVisibility instead.
         * @deprecated since v3.0 <br /> Please use cc.toggleVisibility instead. */
        const create: any;
    }
    namespace RemoveSelf {
        /** Please use cc.removeSelf instead.
         * @deprecated since v3.0 <br /> Please use cc.removeSelf instead. */
        const create: any;
    }
    namespace FlipX {
        /** Plese use cc.flipX instead.
         * @deprecated since v3.0 <br /> Plese use cc.flipX instead. */
        const create: any;
    }
    namespace FlipY {
        /** Please use cc.flipY instead
         * @deprecated since v3.0 <br /> Please use cc.flipY instead. */
        const create: any;
    }
    namespace Place {
        /** Please use cc.place instead.
         * @deprecated since v3.0 <br /> Please use cc.place instead. */
        const create: any;
    }
    namespace CallFunc {
        /** Please use cc.callFunc instead.
         * @deprecated since v3.0 <br /> Please use cc.callFunc instead. */
        const create: any;
    }
}
