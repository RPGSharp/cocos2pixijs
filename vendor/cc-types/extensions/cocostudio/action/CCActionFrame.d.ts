// Type declarations for src/extensions/cocostudio/action/CCActionFrame.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccs {
    /** The action frame of Cocostudio. It's the base class of ccs.ActionMoveFrame, ccs.ActionScaleFrame etc. */
    class ActionFrame {
        constructor(...args: any[]);
    }
    interface ActionFrame {
        /** frame type of ccs.ActionFrame */
        frameType: number;
        /** easing type of ccs.ActionFrame */
        easingType: number;
        /** frame index of ccs.ActionFrame */
        frameIndex: number;
        /** time of ccs.ActionFrame */
        time: number;
        /** The constructor of cc.ActionFrame. */
        ctor(...args: any[]): any;
        /** Returns the action of ActionFrame. its subClass need override it. */
        getAction(duration: any, srcFrame?: ccs.ActionFrame, ...args: any[]): null;
        /** Sets the easing parameter to action frame. */
        setEasingParameter(parameter: any[], ...args: any[]): any;
        /** Sets the easing type to ccs.ActionFrame */
        setEasingType(easingType: number, ...args: any[]): any;
    }
    /** The Cocostudio's move action frame. */
    class ActionMoveFrame {
        constructor(...args: any[]);
    }
    interface ActionMoveFrame extends ccs.ActionFrame {
        /** Construction of ccs.ActionMoveFrame */
        ctor(...args: any[]): any;
        /** Changes the move action position. */
        setPosition(pos: cc.Point | number, y?: number, ...args: any[]): any;
        /** Returns the move action position. */
        getPosition(...args: any[]): cc.Point;
        /** Returns the CCAction of ActionFrame. */
        getAction(duration?: any, ...args: any[]): any;
    }
    /** The Cocostudio's scale action frame */
    class ActionScaleFrame {
        constructor(...args: any[]);
    }
    interface ActionScaleFrame extends ccs.ActionFrame {
        /** Construction of ccs.ActionScaleFrame */
        ctor(...args: any[]): any;
        /** Changes the scale action scaleX. */
        setScaleX(scaleX: any, ...args: any[]): any;
        /** Returns the scale action scaleX. */
        getScaleX(...args: any[]): any;
        /** Changes the scale action scaleY. */
        setScaleY(scaleY: any, ...args: any[]): any;
        /** Returns the scale action scaleY. */
        getScaleY(...args: any[]): any;
        /** Returns the action of ActionFrame. */
        getAction(duration?: any, ...args: any[]): any;
    }
    /** The Cocostudio's rotation action frame. */
    class ActionRotationFrame {
        constructor(...args: any[]);
    }
    interface ActionRotationFrame extends ccs.ActionFrame {
        /** Construction of ccs.ActionRotationFrame */
        ctor(...args: any[]): any;
        /** Changes rotate action rotation. */
        setRotation(rotation: any, ...args: any[]): any;
        /** Returns the rotate action rotation. */
        getRotation(...args: any[]): any;
        /** Returns the CCAction of ActionFrame. */
        getAction(duration?: any, srcFrame?: any, ...args: any[]): any;
    }
    /** The Cocostudio's fade action frame. */
    class ActionFadeFrame {
        constructor(...args: any[]);
    }
    interface ActionFadeFrame extends ccs.ActionFrame {
        /** Construction of ccs.ActionFadeFrame */
        ctor(...args: any[]): any;
        /** Changes the fade action opacity. */
        setOpacity(opacity: any, ...args: any[]): any;
        /** Returns the fade action opacity. */
        getOpacity(...args: any[]): any;
        /** Returns a fade action with easing. */
        getAction(duration?: any, ...args: any[]): any;
    }
    /** The Cocostudio's tint action frame. */
    class ActionTintFrame {
        constructor(...args: any[]);
    }
    interface ActionTintFrame extends ccs.ActionFrame {
        /** Construction of ccs.ActionTintFrame */
        ctor(...args: any[]): any;
        /** Changes the tint action color. */
        setColor(color: cc.Color, ...args: any[]): any;
        /** Returns the color of tint action. */
        getColor(...args: any[]): cc.Color;
        /** Returns a tint action with easing. */
        getAction(duration?: any, ...args: any[]): any;
    }
    /** The flag move action type of Cocostudio frame. */
    const FRAME_TYPE_MOVE: any;
    /** The flag scale action type of Cocostudio frame. */
    const FRAME_TYPE_SCALE: any;
    /** The flag rotate action type of Cocostudio frame. */
    const FRAME_TYPE_ROTATE: any;
    /** The flag tint action type of Cocostudio frame. */
    const FRAME_TYPE_TINT: any;
    /** The flag fade action type of Cocostudio frame. */
    const FRAME_TYPE_FADE: any;
    /** The max flag of Cocostudio frame. */
    const FRAME_TYPE_MAX: any;
    /** The ease type of Cocostudio frame. */
    const FrameEaseType: any;
}
