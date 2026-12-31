// Type declarations for src/extensions/ccui/layouts/UILayoutParameter.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccui {
    /** Base class for ccui.Margin */
    class Margin {
        constructor(...args: any[]);
    }
    interface Margin {
        /** Left of margin */
        left: number;
        /** Top of margin */
        top: number;
        /** right of margin */
        right: number;
        /** bottom of margin */
        bottom: number;
        /** Constructor of ccui.Margin. */
        ctor(...args: any[]): any;
        /** Sets boundary of margin */
        setMargin(l: number, t?: number, r?: number, b?: number, ...args: any[]): any;
        /** Checks target whether equals itself. */
        equals(target: ccui.Margin, ...args: any[]): any;
    }
    /** Layout parameter contains a margin and layout parameter type. It uses for ccui.LayoutManager. */
    class LayoutParameter {
        constructor(...args: any[]);
    }
    interface LayoutParameter {
        /** The constructor of ccui.LayoutParameter. */
        ctor(...args: any[]): any;
        /** Sets Margin to LayoutParameter. */
        setMargin(margin: ccui.Margin, ...args: any[]): any;
        /** Gets Margin of LayoutParameter. */
        getMargin(...args: any[]): ccui.Margin;
        /** Gets LayoutParameterType of LayoutParameter. */
        getLayoutType(...args: any[]): number;
        /** Clones a ccui.LayoutParameter object from itself. */
        clone(...args: any[]): ccui.LayoutParameter;
        /** create clone instance. */
        _createCloneInstance(...args: any[]): ccui.LayoutParameter;
        /** copy properties from model. */
        _copyProperties(model: ccui.LayoutParameter, ...args: any[]): any;
    }
    /** The linear of Layout parameter. its parameter type is ccui.LayoutParameter.LINEAR. */
    class LinearLayoutParameter {
        constructor(...args: any[]);
    }
    interface LinearLayoutParameter extends ccui.LayoutParameter {
        /** The constructor of ccui.LinearLayoutParameter. */
        ctor(...args: any[]): any;
        /** Sets LinearGravity to LayoutParameter. */
        setGravity(gravity: number, ...args: any[]): any;
        /** Gets LinearGravity of LayoutParameter. */
        getGravity(...args: any[]): number;
    }
    /** The relative of layout parameter. Its layout parameter type is ccui.LayoutParameter.RELATIVE. */
    class RelativeLayoutParameter {
        constructor(...args: any[]);
    }
    interface RelativeLayoutParameter extends ccui.LayoutParameter {
        /** The constructor of ccui.RelativeLayoutParameter */
        ctor(...args: any[]): any;
        /** Sets RelativeAlign parameter for LayoutParameter. */
        setAlign(align: number, ...args: any[]): any;
        /** Gets RelativeAlign parameter for LayoutParameter. */
        getAlign(...args: any[]): number;
        /** Sets a key for LayoutParameter. Witch widget named this is relative to. */
        setRelativeToWidgetName(name: string, ...args: any[]): any;
        /** Gets the key of LayoutParameter. Witch widget named this is relative to. */
        getRelativeToWidgetName(...args: any[]): any;
        /** Sets a name in Relative Layout for LayoutParameter. */
        setRelativeName(name: string, ...args: any[]): any;
        /** Gets a name in Relative Layout of LayoutParameter. */
        getRelativeName(...args: any[]): any;
    }
    /** Gets a zero margin object */
    function MarginZero(...args: any[]): ccui.Margin;
    const LINEAR_GRAVITY_NONE: any;
    const LINEAR_GRAVITY_LEFT: any;
    const LINEAR_GRAVITY_TOP: any;
    const LINEAR_GRAVITY_RIGHT: any;
    const LINEAR_GRAVITY_BOTTOM: any;
    const LINEAR_GRAVITY_CENTER_VERTICAL: any;
    const LINEAR_GRAVITY_CENTER_HORIZONTAL: any;
    const RELATIVE_ALIGN_NONE: any;
    const RELATIVE_ALIGN_PARENT_TOP_LEFT: any;
    const RELATIVE_ALIGN_PARENT_TOP_CENTER_HORIZONTAL: any;
    const RELATIVE_ALIGN_PARENT_TOP_RIGHT: any;
    const RELATIVE_ALIGN_PARENT_LEFT_CENTER_VERTICAL: any;
    const RELATIVE_ALIGN_PARENT_CENTER: any;
    const RELATIVE_ALIGN_PARENT_RIGHT_CENTER_VERTICAL: any;
    const RELATIVE_ALIGN_PARENT_LEFT_BOTTOM: any;
    const RELATIVE_ALIGN_PARENT_BOTTOM_CENTER_HORIZONTAL: any;
    const RELATIVE_ALIGN_PARENT_RIGHT_BOTTOM: any;
    const RELATIVE_ALIGN_LOCATION_ABOVE_LEFT: any;
    const RELATIVE_ALIGN_LOCATION_ABOVE_CENTER: any;
    const RELATIVE_ALIGN_LOCATION_ABOVE_RIGHT: any;
    const RELATIVE_ALIGN_LOCATION_LEFT_TOP: any;
    const RELATIVE_ALIGN_LOCATION_LEFT_CENTER: any;
    const RELATIVE_ALIGN_LOCATION_LEFT_BOTTOM: any;
    const RELATIVE_ALIGN_LOCATION_RIGHT_TOP: any;
    const RELATIVE_ALIGN_LOCATION_RIGHT_CENTER: any;
    const RELATIVE_ALIGN_LOCATION_RIGHT_BOTTOM: any;
    const RELATIVE_ALIGN_LOCATION_BELOW_TOP: any;
    const RELATIVE_ALIGN_LOCATION_BELOW_CENTER: any;
    const RELATIVE_ALIGN_LOCATION_BELOW_BOTTOM: any;
    namespace LayoutParameter {
        /** allocates and initializes a LayoutParameter. */
        class create {
            constructor(...args: any[]);
        }
        interface create {}
        /** The none of ccui.LayoutParameter's type. */
        const NONE: any;
        /** The linear of ccui.LayoutParameter's type. */
        const LINEAR: any;
        /** The relative of ccui.LayoutParameter's type. */
        const RELATIVE: any;
    }
    namespace LinearLayoutParameter {
        /** allocates and initializes a LinearLayoutParameter.
         * @deprecated true */
        class create {
            constructor(...args: any[]);
        }
        interface create {}
        /** The none of ccui.LinearLayoutParameter's linear gravity. */
        const NONE: any;
        /** The left of ccui.LinearLayoutParameter's linear gravity. */
        const LEFT: any;
        /** The top of ccui.LinearLayoutParameter's linear gravity. */
        const TOP: any;
        /** The right of ccui.LinearLayoutParameter's linear gravity. */
        const RIGHT: any;
        /** The bottom of ccui.LinearLayoutParameter's linear gravity. */
        const BOTTOM: any;
        /** The center vertical of ccui.LinearLayoutParameter's linear gravity. */
        const CENTER_VERTICAL: any;
        /** The center horizontal of ccui.LinearLayoutParameter's linear gravity. */
        const CENTER_HORIZONTAL: any;
    }
    namespace RelativeLayoutParameter {
        /** Allocates and initializes a RelativeLayoutParameter.
         * @deprecated since v3.0, please use new ccui.RelativeLayoutParameter() instead. */
        function create(...args: any[]): ccui.RelativeLayoutParameter;
        /** The none of ccui.RelativeLayoutParameter's relative align. */
        const NONE: any;
        /** The parent's top left of ccui.RelativeLayoutParameter's relative align. */
        const PARENT_TOP_LEFT: any;
        /** The parent's top center horizontal of ccui.RelativeLayoutParameter's relative align. */
        const PARENT_TOP_CENTER_HORIZONTAL: any;
        /** The parent's top right of ccui.RelativeLayoutParameter's relative align. */
        const PARENT_TOP_RIGHT: any;
        /** The parent's left center vertical of ccui.RelativeLayoutParameter's relative align. */
        const PARENT_LEFT_CENTER_VERTICAL: any;
        /** The center in parent of ccui.RelativeLayoutParameter's relative align. */
        const CENTER_IN_PARENT: any;
        /** The parent's right center vertical of ccui.RelativeLayoutParameter's relative align. */
        const PARENT_RIGHT_CENTER_VERTICAL: any;
        /** The parent's left bottom of ccui.RelativeLayoutParameter's relative align. */
        const PARENT_LEFT_BOTTOM: any;
        /** The parent's bottom center horizontal of ccui.RelativeLayoutParameter's relative align. */
        const PARENT_BOTTOM_CENTER_HORIZONTAL: any;
        /** The parent's right bottom of ccui.RelativeLayoutParameter's relative align. */
        const PARENT_RIGHT_BOTTOM: any;
        /** The location above left align of ccui.RelativeLayoutParameter's relative align. */
        const LOCATION_ABOVE_LEFTALIGN: any;
        /** The location above center of ccui.RelativeLayoutParameter's relative align. */
        const LOCATION_ABOVE_CENTER: any;
        /** The location above right align of ccui.RelativeLayoutParameter's relative align. */
        const LOCATION_ABOVE_RIGHTALIGN: any;
        /** The location left of top align of ccui.RelativeLayoutParameter's relative align. */
        const LOCATION_LEFT_OF_TOPALIGN: any;
        /** The location left of center of ccui.RelativeLayoutParameter's relative align. */
        const LOCATION_LEFT_OF_CENTER: any;
        /** The location left of bottom align of ccui.RelativeLayoutParameter's relative align. */
        const LOCATION_LEFT_OF_BOTTOMALIGN: any;
        /** The location right of top align of ccui.RelativeLayoutParameter's relative align. */
        const LOCATION_RIGHT_OF_TOPALIGN: any;
        /** The location right of center of ccui.RelativeLayoutParameter's relative align. */
        const LOCATION_RIGHT_OF_CENTER: any;
        /** The location right of bottom align of ccui.RelativeLayoutParameter's relative align. */
        const LOCATION_RIGHT_OF_BOTTOMALIGN: any;
        /** The location below left align of ccui.RelativeLayoutParameter's relative align. */
        const LOCATION_BELOW_LEFTALIGN: any;
        /** The location below center of ccui.RelativeLayoutParameter's relative align. */
        const LOCATION_BELOW_CENTER: any;
        /** The location below right align of ccui.RelativeLayoutParameter's relative align. */
        const LOCATION_BELOW_RIGHTALIGN: any;
    }
}
