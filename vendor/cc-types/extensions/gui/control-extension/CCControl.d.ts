// Type declarations for src/extensions/gui/control-extension/CCControl.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** CCControl is inspired by the UIControl API class from the UIKit library of */
    class Control {
        constructor(...args: any[]);
    }
    interface Control extends cc.Layer {
        /** <@readonly> The current control state: cc.CONTROL_STATE_NORMAL | cc.CONTROL_STATE_HIGHLIGHTED | cc.CONTROL_STATE_DISABLED | cc.CONTROL_STATE_SELECTED | cc.CONTROL_STATE_INITIAL */
        state: number;
        /** Indicate whether the control node is enbaled */
        enabled: boolean;
        /** Indicate whether the control node is selected */
        selected: boolean;
        /** Indicate whether the control node is highlighted */
        highlighted: boolean;
        /** The current control state constant. */
        _state: any;
        /** Tells whether the control is enabled */
        setEnabled(enabled: boolean, ...args: any[]): any;
        /** A Boolean value that determines the control selected state. */
        setSelected(selected: boolean, ...args: any[]): any;
        /** A Boolean value that determines whether the control is highlighted. */
        setHighlighted(highlighted: boolean, ...args: any[]): any;
        /** Sends action messages for the given control events. */
        sendActionsForControlEvents(controlEvents: number, ...args: any[]): any;
        /** <p> */
        addTargetWithActionForControlEvents(target: any, action?: Function, controlEvents?: number, ...args: any[]): any;
        /** Removes a target and action for a particular event (or events) from an internal dispatch table. */
        removeTargetWithActionForControlEvents(target: any, action?: Function, controlEvents?: number, ...args: any[]): any;
        /** Returns a point corresponding to the touh location converted into the */
        getTouchLocation(touch: cc.Touch, ...args: any[]): any;
        /** Returns a boolean value that indicates whether a touch is inside the bounds of the receiver. The given touch must be relative to the world. */
        isTouchInside(touch: cc.Touch, ...args: any[]): boolean;
        /** <p> */
        _invocationWithTargetAndActionForControlEvent(target: any, action?: Function, controlEvent?: number, ...args: any[]): cc.Invocation;
        /** Returns the cc.Invocation list for the given control event. If the list does not exist, it'll create an empty array before returning it. */
        _dispatchListforControlEvent(controlEvent: number, ...args: any[]): cc.Invocation;
        /** Adds a target and action for a particular event to an internal dispatch */
        _addTargetWithActionForControlEvent(target: any, action?: any, controlEvent?: any, ...args: any[]): any;
        /** Removes a target and action for a particular event from an internal dispatch table. */
        _removeTargetWithActionForControlEvent(target: any, action?: Function, controlEvent?: number, ...args: any[]): any;
        /** Updates the control layout using its current internal state. */
        needsLayout(...args: any[]): any;
        isOpacityModifyRGB(...args: any[]): any;
        setOpacityModifyRGB(opacityModifyRGB?: any, ...args: any[]): any;
        getState(...args: any[]): any;
        isEnabled(...args: any[]): any;
        isSelected(...args: any[]): any;
        isHighlighted(...args: any[]): any;
        hasVisibleParents(...args: any[]): any;
        ctor(...args: any[]): any;
        init(...args: any[]): any;
        onEnter(...args: any[]): any;
    }
    /** Number of kinds of control event. */
    const CONTROL_EVENT_TOTAL_NUMBER: any;
    /** Kinds of possible events for the control objects. */
    const CONTROL_EVENT_TOUCH_DOWN: any;
    /** The possible state for a control. */
    const CONTROL_STATE_NORMAL: any;
    namespace Control {
        function create(...args: any[]): any;
    }
}
