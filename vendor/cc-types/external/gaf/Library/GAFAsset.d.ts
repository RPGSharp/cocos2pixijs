// Type declarations for src/external/gaf/Library/GAFAsset.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace gaf {
    class Asset {
        constructor(...args: any[]);
    }
    interface Asset {
        initWithGAFFile(filePath: string, textureLoadDelegate?: any, ...args: any[]): boolean;
        initWithGAFBundle(zipFilePath: string, entryFile?: string, delegate?: Function, ...args: any[]): boolean;
        setRootTimelineWithName(name: string, ...args: any[]): any;
        /** Desired atlas scale. */
        desiredAtlasScale(...args: any[]): any;
        /** Sets desired atlas scale. Will choose nearest atlas scale from available. */
        setDesiredAtlasScale(desiredAtlasScale: any, ...args: any[]): any;
        createObject(...args: any[]): gaf.Object;
        createObjectAndRun(looped: any, ...args: any[]): gaf.Object;
        setTextureLoadDelegate(delegate: Function, ...args: any[]): any;
        getSceneFps(...args: any[]): number;
        getSceneWidth(...args: any[]): number;
        getSceneHeight(...args: any[]): number;
        getSceneColor(...args: any[]): any;
        setSceneFps(fps: number, ...args: any[]): any;
        setSceneWidth(width: number, ...args: any[]): any;
        setSceneHeight(height: number, ...args: any[]): any;
        setSceneColor(color4B: any, ...args: any[]): any;
        getHeader(...args: any[]): any;
        isAssetVersionPlayable(...args: any[]): any;
        getGAFFileName(...args: any[]): any;
        ctor(...args: any[]): any;
        isLoaded(...args: any[]): any;
    }
    namespace Asset {
        function create(gafFilePath: string, delegate?: Function, ...args: any[]): gaf.Asset;
        function createWithBundle(zipFilePath: string, entryFile?: string, delegate?: Function, ...args: any[]): gaf.Asset;
    }
}
