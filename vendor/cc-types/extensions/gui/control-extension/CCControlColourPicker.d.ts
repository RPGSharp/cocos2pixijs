// Type declarations for src/extensions/gui/control-extension/CCControlColourPicker.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** ControlColourPicker: color picker ui component. */
    class ControlColourPicker {
        constructor(...args: any[]);
    }
    interface ControlColourPicker extends cc.Control {
        /** <@readonly> The background sprite */
        background: cc.Sprite;
        ctor(...args: any[]): any;
        hueSliderValueChanged(sender: any, controlEvent?: any, ...args: any[]): any;
        colourSliderValueChanged(sender: any, controlEvent?: any, ...args: any[]): any;
        setColor(color?: any, ...args: any[]): any;
        getBackground(...args: any[]): any;
        init(...args: any[]): any;
        setEnabled(enabled?: any, ...args: any[]): any;
        onTouchBegan(...args: any[]): any;
    }
    namespace ControlColourPicker {
        function create(...args: any[]): any;
    }
}
