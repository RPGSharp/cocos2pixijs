// Type declarations for src/cocos2d/tilemap/CCTMXXMLParser.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** <p>cc.TMXLayerInfo contains the information about the layers like: <br /> */
    class TMXLayerInfo {
        constructor(...args: any[]);
    }
    interface TMXLayerInfo extends cc.Class {
        /** Properties of the layer info. */
        properties: any[];
        /** Gets the Properties. */
        getProperties(...args: any[]): any[];
        /** Set the Properties. */
        setProperties(value: any, ...args: any[]): any;
        ctor(...args: any[]): any;
    }
    /** <p>cc.TMXTilesetInfo contains the information about the tilesets like: <br /> */
    class TMXTilesetInfo {
        constructor(...args: any[]);
    }
    interface TMXTilesetInfo extends cc.Class {
        /** Tileset name */
        name: any;
        /** First grid */
        firstGid: any;
        /** Spacing */
        spacing: any;
        /** Margin */
        margin: any;
        /** Filename containing the tiles (should be sprite sheet / texture atlas) */
        sourceImage: any;
        /** Size in pixels of the image */
        imageSize: cc.Size | null;
        /** Return rect */
        rectForGID(gid: number, result?: any, ...args: any[]): cc.Rect;
        ctor(...args: any[]): any;
    }
    /** <p>cc.TMXMapInfo contains the information about the map like: <br/> */
    class TMXMapInfo {
        constructor(tmxFile: string, resourcePath?: string, ...args: any[]);
    }
    interface TMXMapInfo extends cc.saxParser {
        /** Properties of the map info. */
        properties: any[];
        /** Map orientation. */
        orientation: number;
        /** Parent element. */
        parentElement: any;
        /** Parent GID. */
        parentGID: number;
        /** Layer attributes. */
        layerAttrs: any;
        /** Is reading storing characters stream. */
        storingCharacters: boolean;
        /** TMX file name. */
        tmxFileName: string;
        /** Current string stored from characters stream. */
        currentString: string;
        /** Width of the map */
        mapWidth: number;
        /** Height of the map */
        mapHeight: number;
        /** Width of a tile */
        tileWidth: number;
        /** Height of a tile */
        tileHeight: number;
        /** Creates a TMX Format with a tmx file or content string                           <br/> */
        ctor(...args: any[]): any;
        /** Gets Map orientation. */
        getOrientation(...args: any[]): number;
        /** Set the Map orientation. */
        setOrientation(value: number, ...args: any[]): any;
        /** Map width & height */
        getMapSize(...args: any[]): cc.Size;
        /** Map width & height */
        setMapSize(value: cc.Size, ...args: any[]): any;
        /** Tiles width & height */
        getTileSize(...args: any[]): cc.Size;
        /** Tiles width & height */
        setTileSize(value: cc.Size, ...args: any[]): any;
        /** Layers */
        getLayers(...args: any[]): any[];
        /** Layers */
        setLayers(value: cc.TMXLayerInfo, ...args: any[]): any;
        /** tilesets */
        getTilesets(...args: any[]): any[];
        /** tilesets */
        setTilesets(value: cc.TMXTilesetInfo, ...args: any[]): any;
        /** ObjectGroups */
        getObjectGroups(...args: any[]): any[];
        /** ObjectGroups */
        setObjectGroups(value: cc.TMXObjectGroup, ...args: any[]): any;
        /** parent element */
        getParentElement(...args: any[]): any;
        /** parent element */
        setParentElement(value: any, ...args: any[]): any;
        /** parent GID */
        getParentGID(...args: any[]): number;
        /** parent GID */
        setParentGID(value: number, ...args: any[]): any;
        /** Layer attribute */
        getLayerAttribs(...args: any[]): any;
        /** Layer attribute */
        setLayerAttribs(value: any, ...args: any[]): any;
        /** Is reading storing characters stream */
        getStoringCharacters(...args: any[]): boolean;
        /** Is reading storing characters stream */
        setStoringCharacters(value: boolean, ...args: any[]): any;
        /** Properties */
        getProperties(...args: any[]): any[];
        /** Properties */
        setProperties(value: any, ...args: any[]): any;
        /** Initializes a TMX format with a  tmx file */
        initWithTMXFile(tmxFile: string, ...args: any[]): Element;
        /** initializes a TMX format with an XML string and a TMX resource path */
        initWithXML(tmxString: string, resourcePath?: string, ...args: any[]): boolean;
        /** Initalises parsing of an XML file, either a tmx (Map) file or tsx (Tileset) file */
        parseXMLFile(tmxFile: string, isXmlString?: any, ...args: any[]): Element;
        /** initializes parsing of an XML string, either a tmx (Map) string or tsx (Tileset) string */
        parseXMLString(xmlString: string, ...args: any[]): boolean;
        /** Gets the tile properties. */
        getTileProperties(...args: any[]): any;
        /** Set the tile properties. */
        setTileProperties(tileProperties: any, ...args: any[]): any;
        /** Gets the currentString */
        getCurrentString(...args: any[]): string;
        /** Set the currentString */
        setCurrentString(currentString: string, ...args: any[]): any;
        /** Gets the tmxFileName */
        getTMXFileName(...args: any[]): string;
        /** Set the tmxFileName */
        setTMXFileName(fileName: string, ...args: any[]): any;
    }
    const TMX_PROPERTY_NONE: number;
    const TMX_PROPERTY_MAP: number;
    const TMX_PROPERTY_LAYER: number;
    const TMX_PROPERTY_OBJECTGROUP: number;
    const TMX_PROPERTY_OBJECT: number;
    const TMX_PROPERTY_TILE: number;
    const TMX_TILE_HORIZONTAL_FLAG: number;
    const TMX_TILE_VERTICAL_FLAG: number;
    const TMX_TILE_DIAGONAL_FLAG: number;
    const TMX_TILE_FLIPPED_ALL: number;
    const TMX_TILE_FLIPPED_MASK: number;
    namespace TMXMapInfo {
        /** Creates a TMX Format with a tmx file or content string
         * @deprecated since v3.0 please use new cc.TMXMapInfo(tmxFile, resourcePath) instead. */
        function create(tmxFile: string, resourcePath?: string, ...args: any[]): cc.TMXMapInfo;
    }
    namespace TMXLayerInfo {
        const ATTRIB_NONE: number;
        const ATTRIB_BASE64: number;
        const ATTRIB_GZIP: number;
        const ATTRIB_ZLIB: number;
    }
}
