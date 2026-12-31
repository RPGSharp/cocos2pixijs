// Type declarations for src/cocos2d/core/sprites/CCSpriteBatchNode.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** <p> */
    class SpriteBatchNode {
        constructor(fileImage: string | cc.Texture2D, ...args: any[]);
    }
    interface SpriteBatchNode extends cc.Node {
        /** The texture atlas */
        textureAtlas: cc.TextureAtlas;
        /** <@readonly> Descendants of sprite batch node */
        descendants: any[];
        texture: cc.Texture2D;
        shaderProgram: cc.GLProgram;
        /** <p>
         * @deprecated since v3.12 */
        addSpriteWithoutQuad(child: cc.Sprite, z?: number, aTag?: number, ...args: any[]): cc.SpriteBatchNode;
        /** Return null, no texture atlas is used any more
         * @deprecated since v3.12 */
        getTextureAtlas(...args: any[]): cc.TextureAtlas;
        /** TextureAtlas of cc.SpriteBatchNode setter
         * @deprecated since v3.12 */
        setTextureAtlas(textureAtlas: cc.TextureAtlas, ...args: any[]): any;
        /** Return Descendants of cc.SpriteBatchNode
         * @deprecated since v3.12 */
        getDescendants(...args: any[]): any[];
        /** <p> */
        initWithFile(fileImage: string, capacity?: number, ...args: any[]): boolean;
        /** <p> */
        init(fileImage?: any, capacity?: any, ...args: any[]): any;
        /** Do nothing
         * @deprecated since v3.12 */
        increaseAtlasCapacity(...args: any[]): any;
        /** Removes a child given a certain index. It will also cleanup the running actions depending on the cleanup parameter. */
        removeChildAtIndex(index: number, doCleanup?: boolean, ...args: any[]): any;
        /** Do nothing
         * @deprecated since v3.12 */
        rebuildIndexInOrder(pobParent: cc.Sprite, index?: number, ...args: any[]): number;
        /** Returns highest atlas index in child
         * @deprecated since v3.12 */
        highestAtlasIndexInChild(sprite: cc.Sprite, ...args: any[]): number;
        /** Returns lowest atlas index in child
         * @deprecated since v3.12 */
        lowestAtlasIndexInChild(sprite: cc.Sprite, ...args: any[]): number;
        /** Returns index for child
         * @deprecated since v3.12 */
        atlasIndexForChild(sprite: cc.Sprite, ...args: any[]): number;
        /** Sprites use this to start sortChildren, don't call this manually
         * @deprecated since v3.12 */
        reorderBatch(reorder: boolean, ...args: any[]): any;
        /** Sets the source and destination blending function for the texture */
        setBlendFunc(src: number | cc.BlendFunc, dst?: number, ...args: any[]): any;
        /** Returns the blending function used for the texture */
        getBlendFunc(...args: any[]): cc.BlendFunc;
        /** <p> */
        updateQuadFromSprite(sprite: cc.Sprite, index?: number, ...args: any[]): any;
        /** <p>
         * @deprecated since v3.12 */
        insertQuadFromSprite(sprite: cc.Sprite, index?: number, ...args: any[]): any;
        /** Same as addChild(sprite, index)
         * @deprecated since v3.12 */
        insertChild(sprite: cc.Sprite, index?: number, ...args: any[]): any;
        /** Add child at the end */
        appendChild(sprite: cc.Sprite, ...args: any[]): any;
        /** Same as removeChild
         * @deprecated since v3.12 */
        removeSpriteFromAtlas(sprite: cc.Sprite, cleanup?: boolean, ...args: any[]): any;
        /** Set the texture property */
        initWithTexture(tex: cc.Texture2D, ...args: any[]): boolean;
        /** Returns texture of the sprite batch node */
        getTexture(...args: any[]): cc.Texture2D;
        /** Sets the texture of the sprite batch node. */
        setTexture(texture: cc.Texture2D, ...args: any[]): any;
        /** Add child to the sprite batch node (override addChild of cc.Node) */
        addChild(child?: any, zOrder?: any, tag?: any, ...args: any[]): any;
        ctor(...args: any[]): any;
        setShaderProgram(newShaderProgram?: any, ...args: any[]): any;
    }
    namespace SpriteBatchNode {
        /** <p>
         * @deprecated since v3.0, please use new construction instead */
        function create(fileImage: string | cc.Texture2D, ...args: any[]): cc.SpriteBatchNode;
        /** @deprecated since v3.0, please use new construction instead */
        function createWithTexture(...args: any[]): any;
    }
}
