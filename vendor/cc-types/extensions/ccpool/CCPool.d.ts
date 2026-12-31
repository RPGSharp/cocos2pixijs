// Type declarations for src/extensions/ccpool/CCPool.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** <p> */
    class pool {
        constructor(...args: any[]);
    }
    interface pool {
        /** Put the obj in pool */
        putInPool(obj: any, ...args: any[]): any;
        /** Check if this kind of obj has already in pool */
        hasObject(objClass: any, ...args: any[]): any;
        /** Remove the obj if you want to delete it; */
        removeObject(obj: any, ...args: any[]): any;
        /** Get the obj from pool */
        getFromPool(objClass__: any, args__?: any, ...args: any[]): any;
        /** remove all objs in pool and reset the pool */
        drainAllPools(...args: any[]): any;
    }
}
