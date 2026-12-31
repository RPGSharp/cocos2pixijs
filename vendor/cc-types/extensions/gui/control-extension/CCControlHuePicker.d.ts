// Type declarations for src/extensions/gui/control-extension/CCControlHuePicker.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** ControlHuePicker: HUE picker ui component. */
    class ControlHuePicker {
        constructor(...args: any[]);
    }
    interface ControlHuePicker extends cc.Control {
        /** The hue value */
        hue: number;
        /** The hue value in percentage */
        huePercent: number;
        /** <@readonly> The background sprite */
        background: cc.Sprite;
        /** <@readonly> The slider sprite */
        slider: cc.Sprite;
        /** <@readonly> The start position of the picker */
        startPos: cc.Point;
        /** The constructor of cc.ControlHuePicker */
        ctor(...args: any[]): any;
        getHue(...args: any[]): any;
        setHue(hueValue: any, ...args: any[]): any;
        getHuePercentage(...args: any[]): any;
        setHuePercentage(hueValueInPercent: any, ...args: any[]): any;
        setEnabled(enabled?: any, ...args: any[]): any;
        getBackground(...args: any[]): any;
        getSlider(...args: any[]): any;
        getStartPos(...args: any[]): any;
        initWithTargetAndPos(target: any, pos?: any, ...args: any[]): any;
        onTouchBegan(touch: any, event?: any, ...args: any[]): any;
        onTouchMoved(touch: any, event?: any, ...args: any[]): any;
    }
    namespace ControlHuePicker {
        function create(...args: any[]): any;
    }
}
