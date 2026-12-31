// Type declarations for src/extensions/gui/control-extension/CCControlSwitch.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** CCControlSwitch: Switch control ui component */
    class ControlSwitch {
        constructor(...args: any[]);
    }
    interface ControlSwitch extends cc.Control {
        /** Sprite which represents the view. */
        _switchSprite: any;
        /** A Boolean value that determines the off/on state of the switch. */
        _on: any;
        /** Creates a switch with a mask sprite, on/off sprites for on/off states, a thumb sprite and an on/off labels. */
        initWithMaskSprite(maskSprite: any, onSprite?: any, offSprite?: any, thumbSprite?: any, onLabel?: any, offLabel?: any, ...args: any[]): any;
        ctor(...args: any[]): any;
        setOn(isOn: any, animated?: any, ...args: any[]): any;
        isOn(...args: any[]): any;
        hasMoved(...args: any[]): any;
        setEnabled(enabled?: any, ...args: any[]): any;
        locationFromTouch(touch: any, ...args: any[]): any;
        onTouchBegan(touch: any, event?: any, ...args: any[]): any;
        onTouchMoved(touch: any, event?: any, ...args: any[]): any;
        onTouchEnded(touch: any, event?: any, ...args: any[]): any;
        onTouchCancelled(touch: any, event?: any, ...args: any[]): any;
    }
    /** ControlSwitchSprite: Sprite switch control ui component */
    class ControlSwitchSprite {
        constructor(...args: any[]);
    }
    interface ControlSwitchSprite extends cc.Sprite {
        /** Slider's x position */
        sliderX: number;
        /** The position of slider when switch is on */
        onPos: cc.Point;
        /** The position of slider when switch is off */
        offPos: cc.Point;
        /** The texture of the mask */
        maskTexture: cc.Texture2D;
        /** The position of the texture */
        texturePos: cc.Point;
        /** The position of the mask */
        maskPos: cc.Point;
        /** The sprite of switch on */
        onSprite: cc.Sprite;
        /** The sprite of switch off */
        offSprite: cc.Sprite;
        /** The thumb sprite of the switch control */
        thumbSprite: cc.Sprite;
        /** The sprite of switch on */
        onLabel: cc.LabelTTF;
        /** The sprite of switch off */
        offLabel: cc.LabelTTF;
        /** <@readonly> The width of the on side of the switch control */
        onSideWidth: number;
        /** <@readonly> The width of the off side of the switch control */
        offSideWidth: number;
        ctor(...args: any[]): any;
        initWithMaskSprite(maskSprite: any, onSprite?: any, offSprite?: any, thumbSprite?: any, onLabel?: any, offLabel?: any, ...args: any[]): any;
        needsLayout(...args: any[]): any;
        setSliderXPosition(sliderXPosition: any, ...args: any[]): any;
        getSliderXPosition(...args: any[]): any;
        updateTweenAction(value: any, key?: any, ...args: any[]): any;
        setOnPosition(onPosition: any, ...args: any[]): any;
        getOnPosition(...args: any[]): any;
        setOffPosition(offPosition: any, ...args: any[]): any;
        getOffPosition(...args: any[]): any;
        setMaskTexture(maskTexture: any, ...args: any[]): any;
        getMaskTexture(...args: any[]): any;
        setTextureLocation(textureLocation: any, ...args: any[]): any;
        getTextureLocation(...args: any[]): any;
        setMaskLocation(maskLocation: any, ...args: any[]): any;
        getMaskLocation(...args: any[]): any;
        setOnSprite(onSprite: any, ...args: any[]): any;
        getOnSprite(...args: any[]): any;
        setOffSprite(offSprite: any, ...args: any[]): any;
        getOffSprite(...args: any[]): any;
        setThumbSprite(thumbSprite: any, ...args: any[]): any;
        getThumbSprite(...args: any[]): any;
        setOnLabel(onLabel: any, ...args: any[]): any;
        getOnLabel(...args: any[]): any;
        setOffLabel(offLabel: any, ...args: any[]): any;
        getOffLabel(...args: any[]): any;
    }
    namespace ControlSwitch {
        /** Creates a switch with a mask sprite, on/off sprites for on/off states and a thumb sprite. */
        function create(...args: any[]): any;
    }
}
