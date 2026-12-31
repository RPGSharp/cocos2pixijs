// Type declarations for src/cocos2d/actions3d/CCActionPageTurn3D.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** <p> */
    class PageTurn3D {
        constructor(...args: any[]);
    }
    interface PageTurn3D extends cc.Grid3DAction {
        /** Update each tick                                         <br/> */
        update(time?: any, ...args: any[]): any;
        getGrid(...args: any[]): any;
        clone(...args: any[]): any;
    }
    /** create PageTurn3D action */
    function pageTurn3D(duration: number, gridSize?: cc.Size, ...args: any[]): cc.PageTurn3D;
    namespace PageTurn3D {
        /** Please use cc.pageTurn3D instead
         * @deprecated since v3.0 please use cc.pageTurn3D instead. */
        const create: any;
    }
}
