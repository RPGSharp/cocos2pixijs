// Type declarations for src/cocos2d/tilemap/CCTMXObjectGroup.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** cc.TMXObjectGroup represents the TMX object group. */
    class TMXObjectGroup {
        constructor(...args: any[]);
    }
    interface TMXObjectGroup extends cc.Class {
        /** Properties from the group. They can be added using tilemap editors */
        properties: any[];
        /** Name of the group */
        groupName: string;
        /** <p>The cc.TMXObjectGroup's constructor. <br/> */
        ctor(...args: any[]): any;
        /** Offset position of child objects */
        getPositionOffset(...args: any[]): cc.Point;
        /** Offset position of child objects */
        setPositionOffset(offset: cc.Point, ...args: any[]): any;
        /** List of properties stored in a dictionary */
        getProperties(...args: any[]): any[];
        /** List of properties stored in a dictionary */
        setProperties(Var: any, ...args: any[]): any;
        /** Gets the Group name. */
        getGroupName(...args: any[]): string;
        /** Set the Group name */
        setGroupName(groupName: string, ...args: any[]): any;
        /** Return the value for the specific property name */
        propertyNamed(propertyName: string, ...args: any[]): any;
        /** <p>Return the dictionary for the specific object name. <br />
         * @deprecated since v3.4 please use .getObject */
        objectNamed(objectName: string, ...args: any[]): any;
        /** <p>Return the dictionary for the specific object name. <br /> */
        getObject(objectName: string, ...args: any[]): any;
        /** Gets the objects. */
        getObjects(...args: any[]): any[];
        /** Set the objects. */
        setObjects(objects: any, ...args: any[]): any;
    }
}
