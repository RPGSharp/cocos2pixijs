// Type declarations for src/cocos2d/tilemap/CCTMXLayer.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** <p>cc.TMXLayer represents the TMX layer. </p> */
    class TMXLayer {
        constructor(...args: any[]);
    }
    interface TMXLayer extends cc.SpriteBatchNode {
        /** Tiles for layer */
        tiles: any[];
        /** Tileset for layer */
        tileset: cc.TMXTilesetInfo;
        /** Layer orientation */
        layerOrientation: number;
        /** Properties from the layer. They can be added using tilemap editors */
        properties: any[];
        /** Name of the layer */
        layerName: string;
        /** Width of the layer */
        layerWidth: number;
        /** Height of the layer */
        layerHeight: number;
        /** Width of a tile */
        tileWidth: number;
        /** Height of a tile */
        tileHeight: number;
        /** Creates a cc.TMXLayer with an tile set info, a layer info and a map info   <br/> */
        ctor(...args: any[]): any;
        /** Initializes a cc.TMXLayer with a tileset info, a layer info and a map info */
        initWithTilesetInfo(tilesetInfo: cc.TMXTilesetInfo, layerInfo?: cc.TMXLayerInfo, mapInfo?: cc.TMXMapInfo, ...args: any[]): boolean;
        /** Gets layer size. */
        getLayerSize(...args: any[]): cc.Size;
        /** Set layer size */
        setLayerSize(Var: cc.Size, ...args: any[]): any;
        /** Size of the map's tile (could be different from the tile's size) */
        getMapTileSize(...args: any[]): cc.Size;
        /** Set the map tile size. */
        setMapTileSize(Var: cc.Size, ...args: any[]): any;
        /** Pointer to the map of tiles */
        getTiles(...args: any[]): any[];
        /** Pointer to the map of tiles */
        setTiles(Var: any[], ...args: any[]): any;
        /** Tile set information for the layer */
        getTileset(...args: any[]): cc.TMXTilesetInfo;
        /** Tile set information for the layer */
        setTileset(Var: cc.TMXTilesetInfo, ...args: any[]): any;
        /** Layer orientation, which is the same as the map orientation */
        getLayerOrientation(...args: any[]): number;
        /** Layer orientation, which is the same as the map orientation */
        setLayerOrientation(Var: number, ...args: any[]): any;
        /** properties from the layer. They can be added using Tiled */
        getProperties(...args: any[]): any[];
        /** properties from the layer. They can be added using Tiled */
        setProperties(Var: any[], ...args: any[]): any;
        /** Return the value for the specific property name */
        getProperty(propertyName: string, ...args: any[]): any;
        /** Gets the layer name */
        getLayerName(...args: any[]): string;
        /** Set the layer name */
        setLayerName(layerName: string, ...args: any[]): any;
        /** <p>Dealloc the map that contains the tile position from memory. <br /> */
        releaseMap(...args: any[]): any;
        /** <p>Returns the tile (cc.Sprite) at a given a tile coordinate. <br/> */
        getTileAt(pos: cc.Point | number, y?: number, ...args: any[]): cc.Sprite;
        /** Returns the tile gid at a given tile coordinate. <br /> */
        getTileGIDAt(pos: cc.Point | number, y?: number, ...args: any[]): number;
        /** <p>Sets the tile gid (gid = tile global id) at a given tile coordinate.<br /> */
        setTileGID(gid: number, posOrX?: cc.Point | number, flagsOrY?: number, flags?: number, ...args: any[]): any;
        /** lipped tiles can be changed dynamically */
        getTileFlagsAt(pos: cc.Point | number, y?: number, ...args: any[]): number;
        /** Removes a tile at given tile coordinate */
        removeTileAt(pos: cc.Point | number, y?: number, ...args: any[]): any;
        /** Returns the position in pixels of a given tile coordinate */
        getPositionAt(pos: cc.Point | number, y?: number, ...args: any[]): cc.Point;
        addChild(child: any, localZOrder?: any, tag?: any, ...args: any[]): any;
        removeChild(child?: any, cleanup?: any, ...args: any[]): any;
    }
    namespace TMXLayer {
        /** Creates a cc.TMXLayer with an tile set info, a layer info and a map info
         * @deprecated since v3.0 please use new cc.TMXLayer(tilesetInfo, layerInfo, mapInfo) instead. */
        function create(tilesetInfo: cc.TMXTilesetInfo, layerInfo?: cc.TMXLayerInfo, mapInfo?: cc.TMXMapInfo, ...args: any[]): any;
    }
}
