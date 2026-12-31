// Type declarations for src/cocos2d/node-grid/CCNodeGrid.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** <p>NodeGrid class is a class serves as a decorator of cc.Node,<br/> */
    class NodeGrid {
        constructor(...args: any[]);
    }
    interface NodeGrid {
        /** Grid object that is used when applying effects */
        grid: cc.GridBase;
        /** <@writeonly>Target */
        target: cc.Node;
        /** Gets the grid object. */
        getGrid(...args: any[]): cc.GridBase;
        /** Set the grid object. */
        setGrid(grid: cc.GridBase, ...args: any[]): any;
        setGridRect(rect: cc.Rect, ...args: any[]): any;
        getGridRect(...args: any[]): cc.Rect;
        /** Set the target */
        setTarget(target: cc.Node, ...args: any[]): any;
        ctor(...args: any[]): any;
    }
    namespace NodeGrid {
        /** Creates a NodeGrid. <br />
         * @deprecated since v3.0 please new cc.NodeGrid instead. */
        function create(...args: any[]): cc.NodeGrid;
    }
}
