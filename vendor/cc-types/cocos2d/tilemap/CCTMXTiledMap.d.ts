// Type declarations for src/cocos2d/tilemap/CCTMXTiledMap.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** <p>cc.TMXTiledMap knows how to parse and render a TMX map.</p> */
    class TMXTiledMap {
        constructor(tmxFile: string, resourcePath?: string, ...args: any[]);
    }
    interface TMXTiledMap extends cc.Node {
        /** Properties from the map. They can be added using tilemap editors */
        properties: any[];
        /** Map orientation */
        mapOrientation: number;
        /** Object groups of the map */
        objectGroups: any[];
        /** Width of the map */
        mapWidth: number;
        /** Height of the map */
        mapHeight: number;
        /** Width of a tile */
        tileWidth: number;
        /** Height of a tile */
        tileHeight: number;
        /** Creates a TMX Tiled Map with a TMX file  or content string. <br/> */
        ctor(...args: any[]): any;
        /** Gets the map size. */
        getMapSize(...args: any[]): cc.Size;
        /** Set the map size. */
        setMapSize(Var: cc.Size, ...args: any[]): any;
        /** Gets the tile size. */
        getTileSize(...args: any[]): cc.Size;
        /** Set the tile size */
        setTileSize(Var: cc.Size, ...args: any[]): any;
        /** map orientation */
        getMapOrientation(...args: any[]): number;
        /** map orientation */
        setMapOrientation(Var: number, ...args: any[]): any;
        /** object groups */
        getObjectGroups(...args: any[]): any[];
        /** object groups */
        setObjectGroups(Var: any[], ...args: any[]): any;
        /** Gets the properties */
        getProperties(...args: any[]): any;
        /** Set the properties */
        setProperties(Var: any, ...args: any[]): any;
        /** Initializes the instance of cc.TMXTiledMap with tmxFile */
        initWithTMXFile(tmxFile: string, ...args: any[]): boolean;
        /** Initializes the instance of cc.TMXTiledMap with tmxString */
        initWithXML(tmxString: string, resourcePath?: string, ...args: any[]): boolean;
        /** Return All layers array. */
        allLayers(...args: any[]): any[];
        /** return the TMXLayer for the specific layer */
        getLayer(layerName: string, ...args: any[]): cc.TMXLayer;
        /** Return the TMXObjectGroup for the specific group */
        getObjectGroup(groupName: string, ...args: any[]): cc.TMXObjectGroup;
        /** Return the value for the specific property name */
        getProperty(propertyName: string, ...args: any[]): string;
        /** Return properties dictionary for tile GID */
        propertiesForGID(GID: number, ...args: any[]): any;
        /** Return properties dictionary for tile GID */
        getPropertiesForGID(GID: number, ...args: any[]): any;
    }
    /** Orthogonal orientation */
    const TMX_ORIENTATION_ORTHO: number;
    /** Hexagonal orientation */
    const TMX_ORIENTATION_HEX: number;
    /** Isometric orientation */
    const TMX_ORIENTATION_ISO: number;
    namespace TMXTiledMap {
        /** Creates a TMX Tiled Map with a TMX file  or content string.
         * @deprecated since v3.0 please use new cc.TMXTiledMap(tmxFile,resourcePath) instead. */
        function create(tmxFile: string, resourcePath?: string, ...args: any[]): cc.TMXTiledMap | undefined;
    }
}
