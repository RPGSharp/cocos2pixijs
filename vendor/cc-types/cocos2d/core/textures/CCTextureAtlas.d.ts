// Type declarations for src/cocos2d/core/textures/CCTextureAtlas.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** <p>A class that implements a Texture Atlas. <br /> */
    class TextureAtlas {
        constructor(...args: any[]);
    }
    interface TextureAtlas extends cc.Class {
        /** Indicates whether or not the array buffer of the VBO needs to be updated. */
        dirty: boolean;
        /** Image texture for cc.TextureAtlas. */
        texture: HTMLImageElement;
        /** <@readonly> Quantity of quads that can be stored with the current texture atlas size. */
        capacity: number;
        /** <@readonly> Quantity of quads that are going to be drawn. */
        totalQuads: number;
        /** <@readonly> Quads that are going to be rendered */
        quads: any[];
        /** <p>Creates a TextureAtlas with an filename and with an initial capacity for Quads. <br /> */
        ctor(...args: any[]): any;
        /** Quantity of quads that are going to be drawn. */
        getTotalQuads(...args: any[]): number;
        /** Quantity of quads that can be stored with the current texture atlas size */
        getCapacity(...args: any[]): number;
        /** Texture of the texture atlas */
        getTexture(...args: any[]): HTMLImageElement;
        setTexture(texture: HTMLImageElement, ...args: any[]): any;
        /** specify if the array buffer of the VBO needs to be updated */
        setDirty(dirty: boolean, ...args: any[]): any;
        /** whether or not the array buffer of the VBO needs to be updated */
        isDirty(...args: any[]): any;
        /** Quads that are going to be rendered */
        getQuads(...args: any[]): any[];
        setQuads(quads: any[], ...args: any[]): any;
        /** Description */
        description(...args: any[]): string;
        /** <p>Initializes a TextureAtlas with a filename and with a certain capacity for Quads.<br /> */
        initWithFile(file: string, capacity?: number, ...args: any[]): boolean;
        /** <p>Initializes a TextureAtlas with a previously initialized Texture2D object, and<br /> */
        initWithTexture(texture: HTMLImageElement, capacity?: number, ...args: any[]): boolean;
        /** <p>Updates a Quad (texture, vertex and color) at a certain index <br /> */
        updateQuad(quad: cc.V3F_C4B_T2F_Quad, index?: number, ...args: any[]): any;
        /** <p>Inserts a Quad (texture, vertex and color) at a certain index<br /> */
        insertQuad(quad: cc.V3F_C4B_T2F_Quad, index?: number, ...args: any[]): any;
        /** <p> */
        insertQuads(quads: any[], index?: number, amount?: number, ...args: any[]): any;
        /** <p>Removes the quad that is located at a certain index and inserts it at a new index <br /> */
        insertQuadFromIndex(fromIndex: number, newIndex?: number, ...args: any[]): any;
        /** <p>Removes a quad at a given index number.<br /> */
        removeQuadAtIndex(index: number, ...args: any[]): any;
        /** Removes a given number of quads at a given index */
        removeQuadsAtIndex(index: number, amount?: number, ...args: any[]): any;
        /** <p>Removes all Quads. <br /> */
        removeAllQuads(...args: any[]): any;
        /** <p>Resize the capacity of the CCTextureAtlas.<br /> */
        resizeCapacity(newCapacity: number, ...args: any[]): boolean;
        /** Used internally by CCParticleBatchNode                                    <br/> */
        increaseTotalQuadsWith(amount: number, ...args: any[]): any;
        /** Moves an amount of quads from oldIndex at newIndex */
        moveQuadsFromIndex(oldIndex: number, amount?: number, newIndex?: number, ...args: any[]): any;
        /** Ensures that after a realloc quads are still empty                                <br/> */
        fillWithEmptyQuadsFromIndex(index: number, amount?: number, ...args: any[]): any;
        /** Draws all the Atlas's Quads */
        drawQuads(...args: any[]): any;
    }
    namespace TextureAtlas {
        /** <p>Creates a TextureAtlas with an filename and with an initial capacity for Quads. <br />
         * @deprecated since v3.0, please use new cc.TextureAtlas(fileName, capacity) instead */
        function create(fileName: string | cc.Texture2D, capacity?: number, ...args: any[]): any;
        /** @deprecated since v3.0, please use new cc.TextureAtlas(texture) instead */
        function createWithTexture(...args: any[]): any;
    }
}
