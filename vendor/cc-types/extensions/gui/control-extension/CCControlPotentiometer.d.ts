// Type declarations for src/extensions/gui/control-extension/CCControlPotentiometer.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** CCControlPotentiometer: Potentiometer control for Cocos2D. */
    class ControlPotentiometer {
        constructor(...args: any[]);
    }
    interface ControlPotentiometer extends cc.Control {
        /** The current value of the potentionmeter */
        value: number;
        /** The minimum value of the potentionmeter */
        minValue: number;
        /** The maximum value of the potentionmeter */
        maxValue: number;
        /** The progress timer of the potentionmeter */
        progressTimer: cc.ProgressTimer;
        /** The thumb sprite of the potentionmeter */
        thumbSprite: cc.Sprite;
        /** The previous location of the potentionmeter */
        prevLocation: cc.Point;
        /** Contains the receiver’s current value. */
        _value: any;
        /** Contains the minimum value of the receiver. */
        _minimumValue: any;
        /** Contains the maximum value of the receiver. */
        _maximumValue: any;
        initWithTrackSprite_ProgressTimer_ThumbSprite(trackSprite: cc.Sprite, progressTimer?: cc.ProgressTimer, thumbSprite?: cc.Sprite, ...args: any[]): boolean;
        /** the distance between the point1 and point2 */
        distanceBetweenPointAndPoint(point1: cc.Point, point2?: cc.Point, ...args: any[]): number;
        /** the angle in degree between line1 and line2. */
        angleInDegreesBetweenLineFromPoint_toPoint_toLineFromPoint_toPoint(beginLineA: cc.Point, endLineA?: cc.Point, beginLineB?: cc.Point, endLineB?: cc.Point, ...args: any[]): number;
        ctor(...args: any[]): any;
        setEnabled(enabled?: any, ...args: any[]): any;
        setValue(value: any, ...args: any[]): any;
        getValue(...args: any[]): any;
        setMinimumValue(minimumValue: any, ...args: any[]): any;
        getMinimumValue(...args: any[]): any;
        setMaximumValue(maximumValue: any, ...args: any[]): any;
        getMaximumValue(...args: any[]): any;
        isTouchInside(touch?: any, ...args: any[]): any;
        onTouchBegan(touch: any, event?: any, ...args: any[]): any;
        onTouchMoved(touch: any, event?: any, ...args: any[]): any;
        onTouchEnded(touch: any, event?: any, ...args: any[]): any;
        potentiometerBegan(location: any, ...args: any[]): any;
        potentiometerMoved(location: any, ...args: any[]): any;
        potentiometerEnded(location: any, ...args: any[]): any;
        setThumbSprite(sprite: any, ...args: any[]): any;
        getThumbSprite(...args: any[]): any;
        setProgressTimer(sprite: any, ...args: any[]): any;
        getProgressTimer(...args: any[]): any;
        setPreviousLocation(point: any, ...args: any[]): any;
        getPreviousLocation(...args: any[]): any;
    }
    namespace ControlPotentiometer {
        function create(...args: any[]): any;
    }
}
