// Type declarations for src/cocos2d/core/base-nodes/CCAtlasNode.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** <p>cc.AtlasNode is a subclass of cc.Node, it knows how to render a TextureAtlas object. </p> */
    class AtlasNode {
        constructor(tile: string, tileWidth?: number, tileHeight?: number, itemsToRender?: number, ...args: any[]);
    }
    interface AtlasNode extends cc.Node {
        /** Current used texture */
        texture: cc.Texture2D;
        /** Texture atlas for cc.AtlasNode */
        textureAtlas: cc.TextureAtlas;
        /** Number of quads to draw */
        quadsToDraw: number;
        opacity: any;
        color: cc.Color;
        /** <p>Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function.</p> */
        ctor(...args: any[]): any;
        /** Updates the Atlas (indexed vertex array). */
        updateAtlasValues(...args: any[]): any;
        /** Get color value of the atlas node */
        getColor(...args: any[]): cc.Color;
        /** Set whether color should be changed with the opacity value, */
        setOpacityModifyRGB(value: boolean, ...args: any[]): any;
        /** Get whether color should be changed with the opacity value */
        isOpacityModifyRGB(...args: any[]): boolean;
        /** Get node's blend function */
        getBlendFunc(...args: any[]): cc.BlendFunc;
        /** Set node's blend function */
        setBlendFunc(src: number | cc.BlendFunc, dst?: number, ...args: any[]): any;
        /** Set the atlas texture */
        setTextureAtlas(value: cc.TextureAtlas, ...args: any[]): any;
        /** Get the atlas texture */
        getTextureAtlas(...args: any[]): cc.TextureAtlas;
        /** Get the number of quads to be rendered */
        getQuadsToDraw(...args: any[]): number;
        /** Set the number of quads to be rendered */
        setQuadsToDraw(quadsToDraw: number, ...args: any[]): any;
        /** Initializes an cc.AtlasNode object with an atlas texture file name, the width, the height of each tile and the quantity of tiles to render */
        initWithTileFile(tile: string, tileWidth?: number, tileHeight?: number, itemsToRender?: number, ...args: any[]): boolean;
        /** Initializes an CCAtlasNode with an atlas texture, the width, the height of each tile and the quantity of tiles to render */
        initWithTexture(texture: cc.Texture2D, tileWidth?: number, tileHeight?: number, itemsToRender?: number, ...args: any[]): boolean;
        /** Set node's color */
        setColor(color: cc.Color, ...args: any[]): any;
        /** Set node's opacity */
        setOpacity(opacity: number, ...args: any[]): any;
        /** Get the current texture */
        getTexture(...args: any[]): cc.Texture2D;
        /** Replace the current texture with a new one */
        setTexture(texture: cc.Texture2D, ...args: any[]): any;
    }
    namespace AtlasNode {
        /** Creates a cc.AtlasNode with an Atlas file the width and height of each item and the quantity of items to render
         * @deprecated since v3.0, please use new construction instead */
        function create(tile: string, tileWidth?: number, tileHeight?: number, itemsToRender?: number, ...args: any[]): cc.AtlasNode;
    }
}
