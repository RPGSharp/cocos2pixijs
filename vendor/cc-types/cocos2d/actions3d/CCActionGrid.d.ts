// Type declarations for src/cocos2d/actions3d/CCActionGrid.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** Base class for Grid actions */
    class GridAction {
        constructor(duration: number, gridSize?: cc.Size, ...args: any[]);
    }
    interface GridAction extends cc.ActionInterval {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. */
        ctor(...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): any;
        /** called before the action start. It will also set the target. */
        startWithTarget(target: cc.Node, ...args: any[]): any;
        /** Create a cc.ReverseTime action. Opposite with the original motion trajectory. */
        reverse(...args: any[]): any;
        /** Initializes the action with size and duration. */
        initWithDuration(duration?: any, gridSize?: any, ...args: any[]): any;
        /** Returns the grid. */
        getGrid(...args: any[]): cc.GridBase;
    }
    /** Base class for cc.Grid3D actions. <br/> */
    class Grid3DAction {
        constructor(...args: any[]);
    }
    interface Grid3DAction extends cc.GridAction {
        /** returns the grid */
        getGrid(...args: any[]): any;
        /** get rect of the grid */
        getGridRect(...args: any[]): cc.Rect;
        /** returns the vertex than belongs to certain position in the grid.                           <br/> */
        vertex(position: cc.Point, ...args: any[]): cc.Vertex3F;
        /** returns the vertex than belongs to certain position in the grid */
        getVertex(position: cc.Point, ...args: any[]): cc.Vertex3F;
        /** returns the non-transformed vertex than belongs to certain position in the grid          <br/> */
        originalVertex(position: cc.Point, ...args: any[]): cc.Vertex3F;
        /** returns the non-transformed vertex that belongs to certain position in the grid */
        getOriginalVertex(position: cc.Point, ...args: any[]): cc.Vertex3F;
        /** sets a new vertex to a certain position of the grid */
        setVertex(position: cc.Point, vertex?: cc.Vertex3F, ...args: any[]): any;
    }
    /** Base class for cc.TiledGrid3D actions. */
    class TiledGrid3DAction {
        constructor(...args: any[]);
    }
    interface TiledGrid3DAction extends cc.GridAction {
        /** returns the tile that belongs to a certain position of the grid        <br/> */
        tile(position: cc.Point, ...args: any[]): cc.Quad3;
        /** returns the tile that belongs to a certain position of the grid */
        getTile(position: cc.Point, ...args: any[]): cc.Quad3;
        /** returns the non-transformed tile that belongs to a certain position of the grid               <br/> */
        originalTile(position: cc.Point, ...args: any[]): cc.Quad3;
        /** returns the non-transformed tile that belongs to a certain position of the grid */
        getOriginalTile(position: cc.Point, ...args: any[]): cc.Quad3;
        /** sets a new tile to a certain position of the grid */
        setTile(position: cc.Point, coords?: cc.Quad3, ...args: any[]): any;
        /** returns the grid */
        getGrid(...args: any[]): any;
    }
    /** <p> */
    class StopGrid {
        constructor(...args: any[]);
    }
    interface StopGrid extends cc.ActionInstant {
        /** called before the action start. It will also set the target. */
        startWithTarget(target: cc.Node, ...args: any[]): any;
    }
    /** cc.ReuseGrid action */
    class ReuseGrid {
        constructor(times: number, ...args: any[]);
    }
    interface ReuseGrid extends cc.ActionInstant {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. */
        ctor(...args: any[]): any;
        /** initializes an action with the number of times that the current grid will be reused */
        initWithTimes(times: number, ...args: any[]): boolean;
        /** called before the action start. It will also set the target. */
        startWithTarget(target: cc.Node, ...args: any[]): any;
    }
    /** creates the action with size and duration */
    function gridAction(duration: number, gridSize?: cc.Size, ...args: any[]): cc.GridAction;
    /** creates the action with size and duration */
    function grid3DAction(duration: number, gridSize?: cc.Size, ...args: any[]): cc.Grid3DAction;
    /** Creates the action with duration and grid size */
    function tiledGrid3DAction(duration: number, gridSize?: cc.Size, ...args: any[]): cc.TiledGrid3DAction;
    /** Allocates and initializes the action */
    function stopGrid(...args: any[]): cc.StopGrid;
    /** creates an action with the number of times that the current grid will be reused */
    function reuseGrid(times: number, ...args: any[]): cc.ReuseGrid;
    namespace GridAction {
        /** Please use cc.gridAction instead. <br />
         * @deprecated since v3.0 <br /> Please use cc.gridAction instead. */
        const create: any;
    }
    namespace Grid3DAction {
        /** Please use cc.grid3DAction instead. <br />
         * @deprecated since v3.0 <br /> Please use cc.grid3DAction instead. */
        const create: any;
    }
    namespace TiledGrid3DAction {
        /** Please use cc.tiledGrid3DAction instead
         * @deprecated since v3.0 <br /> Please use cc.tiledGrid3DAction instead. */
        const create: any;
    }
    namespace StopGrid {
        /** Please use cc.stopGrid instead
         * @deprecated since v3.0 <br /> Please use cc.stopGrid instead. */
        const create: any;
    }
    namespace ReuseGrid {
        /** Please use cc.reuseGrid instead
         * @deprecated since v3.0 <br /> Please use cc.reuseGrid instead. */
        const create: any;
    }
    namespace renderer {
        const childrenOrderDirty: any;
    }
}
