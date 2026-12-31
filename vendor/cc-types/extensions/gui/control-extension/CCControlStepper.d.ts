// Type declarations for src/extensions/gui/control-extension/CCControlStepper.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** ControlStepper: Stepper ui component. */
    class ControlStepper {
        constructor(...args: any[]);
    }
    interface ControlStepper extends cc.Control {
        /** Indicate whether the stepper wraps */
        wraps: boolean;
        /** The value of the stepper control */
        value: number;
        /** The minimum value of the stepper control */
        minValue: number;
        /** The maximum value of the stepper control */
        maxValue: number;
        /** The interval value for each step of the stepper control */
        stepValue: number;
        /** <@readonly> Indicate whether the stepper value is continuous */
        continuous: boolean;
        /** The sprite for minus button of the stepper control */
        minusSprite: cc.Sprite;
        /** The sprite for plus button of the stepper control */
        plusSprite: cc.Sprite;
        /** The label for minus button of the stepper control */
        minusLabel: cc.LabelTTF;
        /** The label for plus button of the stepper control */
        plusSLabel: cc.LabelTTF;
        plusLabel: any;
        /** Stop the autorepeat. */
        stopAutorepeat(...args: any[]): any;
        ctor(...args: any[]): any;
        initWithMinusSpriteAndPlusSprite(minusSprite: any, plusSprite?: any, ...args: any[]): any;
        setWraps(wraps: any, ...args: any[]): any;
        getWraps(...args: any[]): any;
        setMinimumValue(minimumValue: any, ...args: any[]): any;
        getMinimumValue(...args: any[]): any;
        setMaximumValue(maximumValue: any, ...args: any[]): any;
        getMaximumValue(...args: any[]): any;
        setValue(value: any, ...args: any[]): any;
        getValue(...args: any[]): any;
        setStepValue(stepValue: any, ...args: any[]): any;
        getStepValue(...args: any[]): any;
        isContinuous(...args: any[]): any;
        setValueWithSendingEvent(value: any, send?: any, ...args: any[]): any;
        startAutorepeat(...args: any[]): any;
        update(dt?: any, ...args: any[]): any;
        updateLayoutUsingTouchLocation(location: any, ...args: any[]): any;
        onTouchBegan(touch: any, event?: any, ...args: any[]): any;
        onTouchMoved(touch: any, event?: any, ...args: any[]): any;
        onTouchEnded(touch: any, event?: any, ...args: any[]): any;
        setMinusSprite(sprite: any, ...args: any[]): any;
        getMinusSprite(...args: any[]): any;
        setPlusSprite(sprite: any, ...args: any[]): any;
        getPlusSprite(...args: any[]): any;
        setMinusLabel(sprite: any, ...args: any[]): any;
        getMinusLabel(...args: any[]): any;
        setPlusLabel(sprite: any, ...args: any[]): any;
        getPlusLabel(...args: any[]): any;
    }
    const CONTROL_STEPPER_PARTMINUS: any;
    const CONTROL_STEPPER_PARTPLUS: any;
    const CONTROL_STEPPER_PARTNONE: any;
    const CONTROL_STEPPER_LABELFONT: any;
    const AUTOREPEAT_DELTATIME: any;
    const AUTOREPEAT_INCREASETIME_INCREMENT: any;
    namespace ControlStepper {
        /** Creates a cc.ControlStepper */
        function create(minusSprite: cc.Sprite, plusSprite?: cc.Sprite, ...args: any[]): any;
    }
}
