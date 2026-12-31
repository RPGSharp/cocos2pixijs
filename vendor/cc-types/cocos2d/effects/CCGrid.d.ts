// Type declarations for src/cocos2d/effects/CCGrid.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** Base class for cc.Grid */
    class GridBase {
        constructor(...args: any[]);
    }
    interface GridBase extends cc.Class {
        /** create one cc.GridBase Object */
        ctor(...args: any[]): any;
        /** whether or not the grid is active */
        isActive(...args: any[]): boolean;
        /** whether or not the grid is active */
        setActive(active: number, ...args: any[]): any;
        /** get number of times that the grid will be reused */
        getReuseGrid(...args: any[]): number;
        /** set number of times that the grid will be reused */
        setReuseGrid(reuseGrid: any, ...args: any[]): any;
        /** get size of the grid */
        getGridSize(...args: any[]): cc.Size;
        /** set size of the grid */
        setGridSize(gridSize: cc.Size, ...args: any[]): any;
        /** set rect of the grid */
        setGridRect(rect: cc.Rect, ...args: any[]): any;
        /** get rect of the grid */
        getGridRect(...args: any[]): cc.Rect;
        /** get pixels between the grids */
        getStep(...args: any[]): cc.Point;
        /** set pixels between the grids */
        setStep(step: cc.Point, ...args: any[]): any;
        /** get whether or not the texture is flipped */
        isTextureFlipped(...args: any[]): boolean;
        /** set whether or not the texture is flipped */
        setTextureFlipped(flipped: boolean, ...args: any[]): any;
        initWithSize(gridSize: cc.Size, texture?: cc.Texture2D, flipped?: boolean, rect?: cc.Rect, ...args: any[]): any;
        beforeDraw(...args: any[]): any;
        afterDraw(target: any, ...args: any[]): any;
        beforeBlit(...args: any[]): any;
        afterBlit(...args: any[]): any;
        blit(...args: any[]): any;
        reuse(...args: any[]): any;
        calculateVertexPoints(...args: any[]): any;
        set2DProjection(...args: any[]): any;
    }
    /** cc.Grid3D is a 3D grid implementation. Each vertex has 3 dimensions: x,y,z */
    class Grid3D {
        constructor(...args: any[]);
    }
    interface Grid3D extends cc.GridBase {
        /** create one Grid3D object */
        ctor(...args: any[]): any;
        /** returns the vertex at a given position      <br/> */
        vertex(pos: cc.Point, ...args: any[]): cc.Vertex3F;
        /** returns the vertex at a given position */
        getVertex(pos: cc.Point, ...args: any[]): cc.Vertex3F;
        /** returns the original (non-transformed) vertex at a given position             <br/> */
        originalVertex(pos: cc.Point, ...args: any[]): cc.Vertex3F;
        /** returns the original (non-transformed) vertex at a given position */
        getOriginalVertex(pos: cc.Point, ...args: any[]): cc.Vertex3F;
        /** sets a new vertex at a given position */
        setVertex(pos: cc.Point, vertex?: cc.Vertex3F, ...args: any[]): any;
        beforeBlit(...args: any[]): any;
        afterBlit(...args: any[]): any;
        blit(target?: any, ...args: any[]): any;
        reuse(...args: any[]): any;
        calculateVertexPoints(...args: any[]): any;
        setNeedDepthTestForBlit(needDepthTest: any, ...args: any[]): any;
        getNeedDepthTestForBlit(...args: any[]): any;
    }
    /** cc.TiledGrid3D is a 3D grid implementation. It differs from Grid3D in that   <br/> */
    class TiledGrid3D {
        constructor(...args: any[]);
    }
    interface TiledGrid3D extends cc.GridBase {
        /** create one TiledGrid3D object */
        ctor(...args: any[]): any;
        /** returns the tile at the given position    <br/> */
        tile(pos: cc.Point, ...args: any[]): cc.Quad3;
        /** returns the tile at the given position */
        getTile(pos: cc.Point, ...args: any[]): cc.Quad3;
        /** returns the original tile (untransformed) at the given position */
        getOriginalTile(pos: cc.Point, ...args: any[]): cc.Quad3;
        /** returns the original tile (untransformed) at the given position.      <br/> */
        originalTile(pos: cc.Point, ...args: any[]): cc.Quad3;
        /** sets a new tile */
        setTile(pos: cc.Point, coords?: cc.Quad3, ...args: any[]): any;
        blit(target?: any, ...args: any[]): any;
        reuse(...args: any[]): any;
        calculateVertexPoints(...args: any[]): any;
    }
    namespace GridBase {
        /** create one cc.GridBase Object */
        function create(gridSize: cc.Size, texture?: cc.Texture2D, flipped?: boolean, rect?: cc.Rect, ...args: any[]): cc.GridBase;
    }
    namespace Grid3D {
        /** create one Grid3D object */
        function create(gridSize: cc.Size, texture?: cc.Texture2D, flipped?: boolean, ...args: any[]): cc.Grid3D;
    }
    namespace TiledGrid3D {
        /** create one TiledGrid3D object
         * @deprecated since v3.0, please use new cc.TiledGrid3D(gridSize, texture, flipped) instead */
        function create(gridSize: cc.Size, texture?: cc.Texture2D, flipped?: boolean, ...args: any[]): cc.TiledGrid3D;
    }
}
