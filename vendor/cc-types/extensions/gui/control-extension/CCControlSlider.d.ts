// Type declarations for src/extensions/gui/control-extension/CCControlSlider.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** ControlSlider: Slider ui component. */
    class ControlSlider {
        constructor(...args: any[]);
    }
    interface ControlSlider extends cc.Control {
        /** The value of the slider */
        value: number;
        /** The minimum value of the slider */
        minValue: number;
        /** The maximum value of the slider */
        maxValue: number;
        /** The minimum allowed value of the slider */
        minAllowedValue: number;
        /** The maximum allowed value of the slider */
        maxAllowedValue: number;
        /** <@readonly> Brightness value of the picker */
        thumbSprite: number;
        /** <@readonly> The background sprite */
        progressSprite: cc.Sprite;
        /** <@readonly> The overlay sprite */
        backgroundSprite: cc.Sprite;
        /** Initializes a slider with a background sprite, a progress bar and a thumb */
        initWithSprites(backgroundSprite: cc.Sprite, progressSprite?: cc.Sprite, thumbSprite?: cc.Sprite, ...args: any[]): any;
        /** Returns the value for the given location. */
        valueForLocation(location: any, ...args: any[]): any;
        ctor(...args: any[]): any;
        getValue(...args: any[]): any;
        setValue(value: any, ...args: any[]): any;
        getMinimumValue(...args: any[]): any;
        setMinimumValue(minimumValue: any, ...args: any[]): any;
        getMaximumValue(...args: any[]): any;
        setMaximumValue(maximumValue: any, ...args: any[]): any;
        isTouchInside(touch?: any, ...args: any[]): any;
        locationFromTouch(touch: any, ...args: any[]): any;
        getMinimumAllowedValue(...args: any[]): any;
        setMinimumAllowedValue(val: any, ...args: any[]): any;
        getMaximumAllowedValue(...args: any[]): any;
        setMaximumAllowedValue(val: any, ...args: any[]): any;
        getThumbSprite(...args: any[]): any;
        getProgressSprite(...args: any[]): any;
        getBackgroundSprite(...args: any[]): any;
        setEnabled(enabled?: any, ...args: any[]): any;
        sliderBegan(location: any, ...args: any[]): any;
        sliderMoved(location: any, ...args: any[]): any;
        sliderEnded(location: any, ...args: any[]): any;
        getTouchLocationInControl(touch: any, ...args: any[]): any;
        onTouchBegan(touch: any, event?: any, ...args: any[]): any;
        onTouchMoved(touch: any, event?: any, ...args: any[]): any;
        onTouchEnded(touch: any, event?: any, ...args: any[]): any;
        needsLayout(...args: any[]): any;
    }
    const SLIDER_MARGIN_H: any;
    const SLIDER_MARGIN_V: any;
    namespace ControlSlider {
        /** Creates a slider with a given background sprite and a progress bar and a */
        function create(...args: any[]): any;
    }
}
