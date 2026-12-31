// Type declarations for src/cocos2d/core/layers/CCLayer.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** cc.Layer is a subclass of cc.Node that implements the TouchEventsDelegate protocol.<br/> */
    class Layer {
        constructor(...args: any[]);
    }
    interface Layer extends cc.Node {
        /** <p>Constructor of cc.Layer, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function.</p> */
        ctor(...args: any[]): any;
        /** Sets the layer to cache all of children to a bake sprite, and draw itself by bake sprite. recommend using it in UI.<br/> */
        bake(...args: any[]): any;
        /** Cancel the layer to cache all of children to a bake sprite.<br/> */
        unbake(...args: any[]): any;
        /** Determines if the layer is baked. */
        isBaked(...args: any[]): any;
        visit(parent?: any, ...args: any[]): any;
        addChild(child?: any, localZOrder?: any, tag?: any, ...args: any[]): any;
    }
    /** <p> */
    class LayerColor {
        constructor(color?: cc.Color, width?: number, height?: number, ...args: any[]);
    }
    interface LayerColor extends cc.Layer {
        /** Returns the blend function */
        getBlendFunc(...args: any[]): cc.BlendFunc;
        /** Changes width and height
         * @deprecated since v3.0 please use setContentSize instead */
        changeWidthAndHeight(w: number, h?: number, ...args: any[]): any;
        /** Changes width in Points
         * @deprecated since v3.0 please use setContentSize instead */
        changeWidth(w: number, ...args: any[]): any;
        /** change height in Points
         * @deprecated since v3.0 please use setContentSize instead */
        changeHeight(h: number, ...args: any[]): any;
        /** Constructor of cc.LayerColor */
        ctor(...args: any[]): any;
        /** Initialization of the layer, please do not call this function by yourself, you should pass the parameters to constructor to initialize a layer */
        init(color?: any, width?: any, height?: any, ...args: any[]): any;
        /** Sets the blend func, you can pass either a cc.BlendFunc object or source and destination value separately */
        setBlendFunc(src: number | cc.BlendFunc, dst?: number, ...args: any[]): any;
        setOpacityModifyRGB(value?: any, ...args: any[]): any;
        isOpacityModifyRGB(...args: any[]): any;
        visit(parent: any, ...args: any[]): any;
    }
    /** <p> */
    class LayerGradient {
        constructor(start: cc.Color, end?: cc.Color, v?: cc.Point, ...args: any[]);
    }
    interface LayerGradient extends cc.LayerColor {
        /** Start color of the color gradient */
        startColor: cc.Color;
        /** End color of the color gradient */
        endColor: cc.Color;
        /** Start opacity of the color gradient */
        startOpacity: number;
        /** End opacity of the color gradient */
        endOpacity: number;
        /** Direction vector of the color gradient */
        vector: number;
        /** Indicate whether or not the interpolation will be compressed */
        compressedInterpolation: number;
        width: any;
        height: any;
        colorStops: any[];
        /** Constructor of cc.LayerGradient */
        ctor(...args: any[]): any;
        /** Initialization of the layer, please do not call this function by yourself, you should pass the parameters to constructor to initialize a layer */
        init(start?: any, end?: any, v?: any, stops?: any, ...args: any[]): any;
        /** Sets the untransformed size of the LayerGradient. */
        setContentSize(size: cc.Size | number, height?: number, ...args: any[]): any;
        /** Returns the starting color */
        getStartColor(...args: any[]): cc.Color;
        /** Sets the starting color */
        setStartColor(color: cc.Color, ...args: any[]): any;
        /** Sets the end gradient color */
        setEndColor(color: cc.Color, ...args: any[]): any;
        /** Returns the end color */
        getEndColor(...args: any[]): cc.Color;
        /** Sets starting gradient opacity */
        setStartOpacity(o: number, ...args: any[]): any;
        /** Returns the starting gradient opacity */
        getStartOpacity(...args: any[]): number;
        /** Sets the end gradient opacity */
        setEndOpacity(o: number, ...args: any[]): any;
        /** Returns the end gradient opacity */
        getEndOpacity(...args: any[]): number;
        /** Sets the direction vector of the gradient */
        setVector(Var: cc.Point, ...args: any[]): any;
        /** Returns the direction vector of the gradient */
        getVector(...args: any[]): cc.Point;
        /** Returns whether compressed interpolation is enabled */
        isCompressedInterpolation(...args: any[]): boolean;
        /** Sets whether compressed interpolation is enabled */
        setCompressedInterpolation(compress: boolean, ...args: any[]): any;
        /** Return an array of Object representing a colorStop for the gradient, if no stops was specified */
        getColorStops(...args: any[]): any[];
        /** Set the colorStops to create the gradient using multiple point & color */
        setColorStops(colorStops: any, ...args: any[]): any;
    }
    /** CCMultipleLayer is a CCLayer with the ability to multiplex it's children.<br/> */
    class LayerMultiplex {
        constructor(layers: any[], ...args: any[]);
    }
    interface LayerMultiplex extends cc.Layer {
        /** Constructor of cc.LayerMultiplex */
        ctor(...args: any[]): any;
        /** Initialization of the layer multiplex, please do not call this function by yourself, you should pass the parameters to constructor to initialize a layer multiplex */
        initWithLayers(layers: any[], ...args: any[]): boolean;
        /** Switches to a certain layer indexed by n.<br/> */
        switchTo(n: number, ...args: any[]): any;
        /** Release the current layer and switches to another layer indexed by n.<br/> */
        switchToAndReleaseMe(n: number, ...args: any[]): any;
        /** Add a layer to the multiplex layers list */
        addLayer(layer: cc.Layer, ...args: any[]): any;
    }
    namespace Layer {
        /** Creates a layer
         * @deprecated since v3.0, please use the new construction instead */
        function create(...args: any[]): any;
    }
    namespace LayerColor {
        /** Creates a cc.Layer with color, width and height in Points
         * @deprecated since v3.0 please use the new construction instead */
        function create(color: cc.Color, width?: any, height?: any, ...args: any[]): cc.LayerColor;
    }
    namespace LayerGradient {
        /** Creates a gradient layer
         * @deprecated since v3.0, please use the new construction instead */
        function create(start: cc.Color, end?: cc.Color, v?: any, stops?: any, ...args: any[]): cc.LayerGradient;
    }
    namespace LayerMultiplex {
        /** Creates a cc.LayerMultiplex with one or more layers using a variable argument list.
         * @deprecated since v3.0, please use new construction instead */
        function create(...args: any[]): any;
    }
}
