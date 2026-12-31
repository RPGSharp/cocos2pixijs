// Type declarations for src/extensions/gui/control-extension/CCControlSaturationBrightnessPicker.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** ControlSaturationBrightnessPicker: Saturation brightness picker ui component. */
    class ControlSaturationBrightnessPicker {
        constructor(...args: any[]);
    }
    interface ControlSaturationBrightnessPicker extends cc.Control {
        /** <@readonly> Saturation value of the picker */
        saturation: number;
        /** <@readonly> Brightness value of the picker */
        brightness: number;
        /** <@readonly> The background sprite */
        background: cc.Sprite;
        /** <@readonly> The overlay sprite */
        overlay: cc.Sprite;
        /** <@readonly> The shadow sprite */
        shadow: cc.Sprite;
        /** <@readonly> The slider sprite */
        slider: cc.Sprite;
        /** <@readonly> The start position of the picker */
        startPos: cc.Point;
        /** The constructor of cc.ControlSaturationBrightnessPicker */
        ctor(...args: any[]): any;
        getSaturation(...args: any[]): any;
        getBrightness(...args: any[]): any;
        getBackground(...args: any[]): any;
        getOverlay(...args: any[]): any;
        getShadow(...args: any[]): any;
        getSlider(...args: any[]): any;
        getStartPos(...args: any[]): any;
        initWithTargetAndPos(target: any, pos?: any, ...args: any[]): any;
        setEnabled(enabled?: any, ...args: any[]): any;
        updateWithHSV(hsv: any, ...args: any[]): any;
        updateDraggerWithHSV(hsv: any, ...args: any[]): any;
        onTouchBegan(touch: any, event?: any, ...args: any[]): any;
        onTouchMoved(touch: any, event?: any, ...args: any[]): any;
    }
    namespace ControlSaturationBrightnessPicker {
        /** Creates a cc.ControlSaturationBrightnessPicker */
        function create(target: cc.Node, pos?: cc.Point, ...args: any[]): any;
    }
}
