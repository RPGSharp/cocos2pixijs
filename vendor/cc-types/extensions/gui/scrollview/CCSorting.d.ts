// Type declarations for src/extensions/gui/scrollview/CCSorting.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** The sortable object interface */
    class SortableObject {
        constructor(...args: any[]);
    }
    interface SortableObject extends cc.Class {
        setObjectID(objectId: any, ...args: any[]): any;
        getObjectID(...args: any[]): any;
    }
    /** The SortedObject class */
    class SortedObject {
        constructor(...args: any[]);
    }
    interface SortedObject extends cc.SortableObject {
        ctor(...args: any[]): any;
        setObjectID(objectID: any, ...args: any[]): any;
        getObjectID(...args: any[]): any;
    }
    /** Array for object sorting utils */
    class ArrayForObjectSorting {
        constructor(...args: any[]);
    }
    interface ArrayForObjectSorting extends cc.Class {
        /** Inserts a given object into array. */
        insertSortedObject(addObject: any, ...args: any[]): any;
        ctor(...args: any[]): any;
        removeSortedObject(delObject: any, ...args: any[]): any;
        setObjectID_ofSortedObject(tag: any, setObject?: any, ...args: any[]): any;
        objectWithObjectID(tag: any, ...args: any[]): any;
        getObjectWithObjectID(tag: any, ...args: any[]): any;
        indexOfSortedObject(idxObj: any, ...args: any[]): any;
        count(...args: any[]): any;
        lastObject(...args: any[]): any;
        objectAtIndex(idx: any, ...args: any[]): any;
        addObject(addObj: any, ...args: any[]): any;
        removeObjectAtIndex(idx: any, ...args: any[]): any;
        insertObject(addObj: any, idx?: any, ...args: any[]): any;
    }
}
