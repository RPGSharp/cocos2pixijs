// Type declarations for src/extensions/gui/control-extension/CCControlButton.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** CCControlButton: Button control for Cocos2D. */
    class ControlButton {
        constructor(...args: any[]);
    }
    interface ControlButton extends cc.Control {
        /** Indicate whether the background image will be adjusted */
        adjustBackgroundImage: boolean;
        /** Indicate whether the button will be zoomed while touch down */
        zoomOnTouchDown: boolean;
        /** The preferred size of the control button */
        preferredSize: cc.Size;
        /** The anchor point for the label of the control button */
        labelAnchor: boolean;
        adjustBackground: any;
        /** Adjust the background image. YES by default. If the property is set to NO, the background will use the preferred size of the background image. */
        doesAdjustBackgroundImage(...args: any[]): boolean;
        /** Adjust the button zooming on touchdown. Default value is YES. */
        getZoomOnTouchDown(...args: any[]): any;
        /** The preferred size of the button, if label is larger it will be expanded. */
        getPreferredSize(...args: any[]): any;
        /** The current title that is displayed on the button. */
        _getCurrentTitle(...args: any[]): any;
        /** The current color used to display the title. */
        _getCurrentTitleColor(...args: any[]): any;
        /** Flag to know if the button is currently pushed. */
        isPushed(...args: any[]): any;
        /** set the margins at once (so we only have to do one call of needsLayout) */
        setMargins(marginH: number, marginV?: number, ...args: any[]): any;
        /** Returns the title used for a state. */
        getTitleForState(state: number, ...args: any[]): any;
        /** <p> */
        setTitleForState(title: any, state?: number, ...args: any[]): any;
        /** Returns the title color used for a state. */
        getTitleColorForState(state: number, ...args: any[]): cc.Color;
        /** Sets the color of the title to use for the specified state. */
        setTitleColorForState(color: cc.Color, state?: number, ...args: any[]): any;
        /** Returns the title label used for a state. */
        getTitleLabelForState(state: any, ...args: any[]): cc.Node;
        /** <p>Sets the title label to use for the specified state.                                          <br/> */
        setTitleLabelForState(titleLabel: cc.Node, state?: number, ...args: any[]): any;
        /** Sets the title TTF filename to use for the specified state. */
        setTitleTTFForState(fntFile: any, state?: number, ...args: any[]): any;
        /** return the title TTF filename to use for the specified state. */
        getTitleTTFForState(state: number, ...args: any[]): any;
        setTitleTTFSizeForState(size: number, state?: number, ...args: any[]): any;
        /** return the font size of LabelTTF to use for the specified state */
        getTitleTTFSizeForState(state: number, ...args: any[]): number;
        /** Sets the font of the label, changes the label to a CCLabelBMFont if necessary. */
        setTitleBMFontForState(fntFile: any, state?: number, ...args: any[]): any;
        /** Returns the background sprite used for a state. */
        getBackgroundSpriteForState(state: number, ...args: any[]): any;
        /** Sets the background sprite to use for the specified button state. */
        setBackgroundSpriteForState(sprite: any, state?: number, ...args: any[]): any;
        /** Sets the background spriteFrame to use for the specified button state. */
        setBackgroundSpriteFrameForState(spriteFrame: cc.SpriteFrame, state?: number, ...args: any[]): any;
        ctor(...args: any[]): any;
        init(...args: any[]): any;
        needsLayout(...args: any[]): any;
        initWithLabelAndBackgroundSprite(label: any, backgroundSprite?: any, ...args: any[]): any;
        initWithTitleAndFontNameAndFontSize(title: any, fontName?: any, fontSize?: any, ...args: any[]): any;
        initWithBackgroundSprite(sprite: any, ...args: any[]): any;
        setAdjustBackgroundImage(adjustBackgroundImage: any, ...args: any[]): any;
        setZoomOnTouchDown(zoomOnTouchDown: any, ...args: any[]): any;
        setPreferredSize(size: any, ...args: any[]): any;
        getLabelAnchorPoint(...args: any[]): any;
        setLabelAnchorPoint(labelAnchorPoint: any, ...args: any[]): any;
        getOpacity(...args: any[]): any;
        setOpacity(opacity?: any, ...args: any[]): any;
        setColor(color?: any, ...args: any[]): any;
        getColor(...args: any[]): any;
        setEnabled(enabled?: any, ...args: any[]): any;
        setSelected(enabled?: any, ...args: any[]): any;
        setHighlighted(enabled?: any, ...args: any[]): any;
        onTouchBegan(touch: any, event?: any, ...args: any[]): any;
        onTouchMoved(touch: any, event?: any, ...args: any[]): any;
        onTouchEnded(touch: any, event?: any, ...args: any[]): any;
        onTouchCancelled(touch: any, event?: any, ...args: any[]): any;
        getTitleBMFontForState(state: any, ...args: any[]): any;
    }
    namespace ControlButton {
        function create(...args: any[]): any;
    }
}
