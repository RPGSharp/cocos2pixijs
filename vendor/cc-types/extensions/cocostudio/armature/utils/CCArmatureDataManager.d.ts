// Type declarations for src/extensions/cocostudio/armature/utils/CCArmatureDataManager.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccs {
    /** RelativeData uses to save plist files, armature files, animations and textures for armature data manager. */
    class RelativeData {
        constructor(...args: any[]);
    }
    interface RelativeData {
        plistFiles: any;
        armatures: any;
        animations: any;
        textures: any;
    }
    /** ccs.armatureDataManager is a singleton object which format and manage armature configuration and armature animation */
    class armatureDataManager {
        constructor(...args: any[]);
    }
    interface armatureDataManager {
        /** Removes armature cache data by configFilePath */
        removeArmatureFileInfo(configFilePath: string, ...args: any[]): any;
        /** Adds armature data */
        addArmatureData(id: any, armatureData?: ccs.ArmatureData, configFilePath?: any, ...args: any[]): any;
        /** Gets armatureData by id */
        getArmatureData(id: string, ...args: any[]): ccs.ArmatureData;
        /** Removes armature data from armature data manager. */
        removeArmatureData(id: any, ...args: any[]): any;
        /** Adds animation data to armature data manager. */
        addAnimationData(id: string, animationData?: ccs.AnimationData, configFilePath?: any, ...args: any[]): any;
        /** Gets animationData by id */
        getAnimationData(id: string, ...args: any[]): ccs.AnimationData;
        /** Removes animation data */
        removeAnimationData(id: any, ...args: any[]): any;
        /** Adds texture data to Armature data manager. */
        addTextureData(id: string, textureData?: ccs.TextureData, configFilePath?: any, ...args: any[]): any;
        /** Gets textureData by id */
        getTextureData(id: string, ...args: any[]): ccs.TextureData;
        /** Removes texture data by id */
        removeTextureData(id: any, ...args: any[]): any;
        /** Adds ArmatureFileInfo, it is managed by CCArmatureDataManager. */
        addArmatureFileInfo(__imagePath: string, plistPath?: string, configFilePath__?: string, ...args: any[]): any;
        /** Adds ArmatureFileInfo, it is managed by CCArmatureDataManager. */
        addArmatureFileInfoAsync(__imagePath: string, plistPath?: string, configFilePath?: string, selector?: Function, target__?: any, ...args: any[]): any;
        /** Add sprite frame to CCSpriteFrameCache, it will save display name and it's relative image name */
        addSpriteFrameFromFile(plistPath: string, imagePath?: string, configFilePath?: string, ...args: any[]): any;
        /** Returns whether or not need auto load sprite file */
        isAutoLoadSpriteFile(...args: any[]): any;
        /** Returns armature Data of Armature data manager. */
        getArmatureDatas(...args: any[]): any;
        /** Returns animation data of Armature data manager. */
        getAnimationDatas(...args: any[]): any;
        /** Returns texture data of Armature data manager. */
        getTextureDatas(...args: any[]): any;
        /** Adds RelativeData of Armature data manager. */
        addRelativeData(configFilePath: string, ...args: any[]): any;
        /** Gets RelativeData of Armature data manager. */
        getRelativeData(configFilePath: string, ...args: any[]): ccs.RelativeData;
        /** Clear data */
        clear(...args: any[]): any;
    }
}
