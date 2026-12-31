// Type declarations for src/extensions/cocostudio/timeline/Frame.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccs {
    /** Timeline Frame. */
    class Frame {
        constructor(...args: any[]);
    }
    interface Frame {
        /** Set the frame index */
        setFrameIndex(frameIndex: any, ...args: any[]): any;
        /** Get the frame index */
        getFrameIndex(...args: any[]): null;
        /** Set timeline */
        setTimeline(timeline: any, ...args: any[]): any;
        /** Get timeline */
        getTimeline(timeline: any, ...args: any[]): any;
        /** Set Node */
        setNode(node: cc.Node, ...args: any[]): any;
        /** gets the Node */
        getNode(...args: any[]): any;
        /** set tween */
        setTween(tween: any, ...args: any[]): any;
        /** Gets the tween */
        isTween(...args: any[]): any;
        /** the execution of the callback */
        onEnter(nextFrame: ccs.Frame, ...args: any[]): any;
        /** Each frame logic */
        apply(percent: any, ...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): ccs.Frame;
        ctor(...args: any[]): any;
        tweenPercent(percent: any, ...args: any[]): any;
        setEasingParams(easingParams: any, ...args: any[]): any;
        getEasingParams(...args: any[]): any;
        setTweenType(tweenType: any, ...args: any[]): any;
        getTweenType(...args: any[]): any;
        isEnterWhenPassed(...args: any[]): any;
    }
    /** Visible frame */
    class VisibleFrame {
        constructor(...args: any[]);
    }
    interface VisibleFrame extends ccs.Frame {
        /** the execution of the callback */
        onEnter(nextFrame: ccs.Frame, ...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
        /** Set display state */
        setVisible(visible: boolean, ...args: any[]): any;
        /** Get the display state */
        isVisible(...args: any[]): boolean;
        ctor(...args: any[]): any;
    }
    /** Texture frame */
    class TextureFrame {
        constructor(...args: any[]);
    }
    interface TextureFrame extends ccs.Frame {
        /** Set the node element to draw texture */
        setNode(node: cc.Node, ...args: any[]): any;
        /** the execution of the callback */
        onEnter(nextFrame: ccs.Frame, ...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
        /** Set the texture name */
        setTextureName(textureName: any, ...args: any[]): any;
        /** Gets the Texture name */
        getTextureName(...args: any[]): null;
        ctor(...args: any[]): any;
    }
    /** Rotation Frame */
    class RotationFrame {
        constructor(...args: any[]);
    }
    interface RotationFrame extends ccs.Frame {
        /** the execution of the callback */
        onEnter(nextFrame: ccs.Frame, ...args: any[]): any;
        /** Each frame logic */
        _onApply(percent: any, ...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
        /** Set the rotation */
        setRotation(rotation: number, ...args: any[]): any;
        /** Gets the rotation */
        getRotation(...args: any[]): number;
        ctor(...args: any[]): any;
    }
    /** Skew frame */
    class SkewFrame {
        constructor(...args: any[]);
    }
    interface SkewFrame extends ccs.Frame {
        /** the execution of the callback */
        onEnter(nextFrame: ccs.Frame, ...args: any[]): any;
        /** Each frame logic */
        _onApply(percent: any, ...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
        /** Set the skew x */
        setSkewX(skewx: number, ...args: any[]): any;
        /** Gets the skew x */
        getSkewX(...args: any[]): number;
        /** Set the skew y */
        setSkewY(skewy: number, ...args: any[]): any;
        /** Gets the skew y */
        getSkewY(...args: any[]): number;
        ctor(...args: any[]): any;
    }
    /** Rotation skew frame */
    class RotationSkewFrame {
        constructor(...args: any[]);
    }
    interface RotationSkewFrame extends ccs.SkewFrame {
        /** the execution of the callback */
        onEnter(nextFrame: ccs.Frame, ...args: any[]): any;
        /** Each frame logic */
        _onApply(percent: any, ...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
    }
    /** Position frame */
    class PositionFrame {
        constructor(...args: any[]);
    }
    interface PositionFrame extends ccs.Frame {
        /** the execution of the callback */
        onEnter(nextFrame: ccs.Frame, ...args: any[]): any;
        /** Each frame logic */
        _onApply(percent: any, ...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
        /** Set the position */
        setPosition(position: any, ...args: any[]): any;
        /** gets the position */
        getPosition(...args: any[]): any;
        /** Set the position x */
        setX(x: number, ...args: any[]): any;
        /** Gets the position x */
        getX(...args: any[]): number;
        /** Set the position y */
        setY(y: number, ...args: any[]): any;
        /** Gets the position y */
        getY(...args: any[]): number;
        ctor(...args: any[]): any;
    }
    /** Scale frame */
    class ScaleFrame {
        constructor(...args: any[]);
    }
    interface ScaleFrame {
        /** the execution of the callback */
        onEnter(nextFrame: ccs.Frame, ...args: any[]): any;
        /** Each frame logic */
        _onApply(percent: any, ...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): ccs.ScaleFrame;
        /** Set the scale */
        setScale(scale: number, ...args: any[]): any;
        /** Set the scale x */
        setScaleX(scaleX: number, ...args: any[]): any;
        /** Gets the scale x */
        getScaleX(...args: any[]): number;
        /** Set the scale y */
        setScaleY(scaleY: number, ...args: any[]): any;
        /** Gets the scale y */
        getScaleY(...args: any[]): number;
        ctor(...args: any[]): any;
    }
    /** AnchorPoint frame */
    class AnchorPointFrame {
        constructor(...args: any[]);
    }
    interface AnchorPointFrame extends ccs.Frame {
        /** the execution of the callback */
        onEnter(nextFrame: ccs.Frame, ...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
        /** Set the anchor point */
        setAnchorPoint(point: any, ...args: any[]): any;
        /** Gets the anchor point */
        getAnchorPoint(...args: any[]): any;
        ctor(...args: any[]): any;
    }
    /** Inner action frame */
    class InnerActionFrame {
        constructor(...args: any[]);
    }
    interface InnerActionFrame extends ccs.Frame {
        /** the execution of the callback */
        onEnter(nextFrame: ccs.Frame, ...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
        /** Set the inner action type */
        setInnerActionType(type: any, ...args: any[]): any;
        /** Gets the inner action type */
        getInnerActionType(...args: any[]): any;
        /** Set the start frame index */
        setStartFrameIndex(frameIndex: number, ...args: any[]): any;
        /** Get the start frame index */
        getStartFrameIndex(...args: any[]): number;
        ctor(...args: any[]): any;
        setAnimationName(animationName: any, ...args: any[]): any;
        setSingleFrameIndex(frameIndex: any, ...args: any[]): any;
        getSingleFrameIndex(...args: any[]): any;
        setEnterWithName(isEnterWithName: any, ...args: any[]): any;
        getEnterWithName(...args: any[]): any;
    }
    /** Color frame */
    class ColorFrame {
        constructor(...args: any[]);
    }
    interface ColorFrame extends ccs.Frame {
        /** the execution of the callback */
        onEnter(nextFrame?: any, ...args: any[]): any;
        /** Each frame logic */
        _onApply(percent: any, ...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
        /** Set the color */
        setColor(color: any, ...args: any[]): any;
        /** Gets the color */
        getColor(...args: any[]): any;
        ctor(...args: any[]): any;
    }
    /** Alpha frame */
    class AlphaFrame {
        constructor(...args: any[]);
    }
    interface AlphaFrame extends ccs.Frame {
        /** Set the alpha */
        setAlpha(alpha: number, ...args: any[]): any;
        /** Gets the alpha */
        getAlpha(...args: any[]): number;
        ctor(...args: any[]): any;
        onEnter(nextFrame?: any, ...args: any[]): any;
        clone(...args: any[]): any;
    }
    /** Event frame */
    class EventFrame {
        constructor(...args: any[]);
    }
    interface EventFrame extends ccs.Frame {
        /** the execution of the callback */
        onEnter(nextFrame: ccs.Frame, ...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
        /** Set the event */
        setEvent(event: any, ...args: any[]): any;
        /** Gets the event */
        getEvent(...args: any[]): null;
        ctor(...args: any[]): any;
    }
    /** zOrder frame */
    class ZOrderFrame {
        constructor(...args: any[]);
    }
    interface ZOrderFrame extends ccs.Frame {
        /** the execution of the callback */
        onEnter(nextFrame: ccs.Frame, ...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
        /** Set the zOrder */
        setZOrder(zorder: number, ...args: any[]): any;
        /** Gets the zOrder */
        getZOrder(...args: any[]): number;
    }
    class BlendFuncFrame {
        constructor(...args: any[]);
    }
    interface BlendFuncFrame extends ccs.Frame {
        ctor(...args: any[]): any;
        onEnter(nextFrame?: any, currentFrameIndex?: any, ...args: any[]): any;
        clone(...args: any[]): any;
        setBlendFunc(blendFunc: any, ...args: any[]): any;
        getBlendFunc(...args: any[]): any;
    }
    const InnerActionType: any;
    namespace VisibleFrame {
        /** Create the visible frame
         * @deprecated v3.0, please use new ccs.VisibleFrame() instead. */
        function create(...args: any[]): ccs.VisibleFrame;
    }
    namespace TextureFrame {
        /** Create the Texture frame
         * @deprecated v3.0, please use new ccs.TextureFrame() instead. */
        function create(...args: any[]): ccs.TextureFrame;
    }
    namespace RotationFrame {
        /** Create the Rotation frame
         * @deprecated v3.0, please use new ccs.RotationFrame() instead. */
        function create(...args: any[]): ccs.RotationFrame;
    }
    namespace SkewFrame {
        /** Create the Skew frame
         * @deprecated v3.0, please use new ccs.SkewFrame() instead. */
        function create(...args: any[]): ccs.SkewFrame;
    }
    namespace RotationSkewFrame {
        /** Create the RotationSkew frame
         * @deprecated v3.0, please use new ccs.RotationSkewFrame() instead. */
        function create(...args: any[]): ccs.RotationSkewFrame;
    }
    namespace PositionFrame {
        /** Create the Position frame
         * @deprecated v3.0, please use new ccs.PositionFrame() instead. */
        function create(...args: any[]): ccs.PositionFrame;
    }
    namespace ScaleFrame {
        /** Create the Scale frame
         * @deprecated v3.0, please use new ccs.ScaleFrame() instead. */
        function create(...args: any[]): ccs.ScaleFrame;
    }
    namespace AnchorPointFrame {
        /** Create the AnchorPoint frame
         * @deprecated v3.0, please use new ccs.AnchorPointFrame() instead. */
        function create(...args: any[]): ccs.AnchorPointFrame;
    }
    namespace InnerActionFrame {
        /** Create the InnerAction frame
         * @deprecated v3.0, please use new ccs.InnerActionFrame() instead. */
        function create(...args: any[]): ccs.InnerActionFrame;
    }
    namespace ColorFrame {
        /** Create the Color frame
         * @deprecated v3.0, please use new ccs.ColorFrame() instead. */
        function create(...args: any[]): ccs.ColorFrame;
    }
    namespace EventFrame {
        /** Create the Event frame
         * @deprecated v3.0, please use new ccs.EventFrame() instead. */
        function create(...args: any[]): ccs.EventFrame;
    }
    namespace ZOrderFrame {
        /** Create the ZOrder frame
         * @deprecated v3.0, please use new ccs.ZOrderFrame() instead. */
        function create(...args: any[]): ccs.ZOrderFrame;
    }
    namespace BlendFuncFrame {
        function create(...args: any[]): any;
    }
    namespace Frame {
        const tweenToMap: any;
    }
}
