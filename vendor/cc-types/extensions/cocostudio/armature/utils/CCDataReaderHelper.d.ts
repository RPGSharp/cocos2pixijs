// Type declarations for src/extensions/cocostudio/armature/utils/CCDataReaderHelper.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccs {
    /** ccs.dataReaderHelper is a singleton object for reading CocoStudio data */
    class dataReaderHelper {
        constructor(...args: any[]);
    }
    interface dataReaderHelper {
        /** Add armature data from file. */
        addDataFromFile(filePath: string, ...args: any[]): any;
        /** Adds data from file with Async. */
        addDataFromFileAsync(imagePath: string, plistPath?: string, filePath?: string, selector?: Function, target?: any, ...args: any[]): any;
        /** Removes config file from config file list. */
        removeConfigFile(configFile: string, ...args: any[]): any;
        /** Translate XML export from Dragon Bone flash tool to data, and save them. When you add a new xml, the data already saved will be keeped. */
        addDataFromCache(skeleton: any, dataInfo?: any, ...args: any[]): any;
        /** decode xml armature data. */
        decodeArmature(armatureXML: any, dataInfo?: any, ...args: any[]): ccs.ArmatureData;
        /** decode json armature data. */
        decodeArmatureFromJSON(json: any, dataInfo?: any, ...args: any[]): ccs.ArmatureData;
        /** decode xml bone data. */
        decodeBone(boneXML: any, parentXML?: any, dataInfo?: any, ...args: any[]): ccs.BoneData;
        /** decode json bone data. */
        decodeBoneFromJson(json: any, dataInfo?: any, ...args: any[]): ccs.BoneData;
        /** decode xml display data of bone */
        decodeBoneDisplay(displayXML: any, dataInfo?: any, ...args: any[]): ccs.DisplayData;
        /** Decodes json display data of bone. */
        decodeBoneDisplayFromJson(json: any, dataInfo?: any, ...args: any[]): ccs.DisplayData;
        /** Decodes xml animation data. */
        decodeAnimation(animationXML: any, dataInfo?: any, ...args: any[]): ccs.AnimationData;
        /** Decodes animation json data. */
        decodeAnimationFromJson(json: any, dataInfo?: any, ...args: any[]): ccs.AnimationData;
        /** Decodes xml movement data. */
        decodeMovement(movementXML: any, armatureData?: ccs.ArmatureData, dataInfo?: any, ...args: any[]): ccs.MovementData;
        /** Decodes json movement data. */
        decodeMovementFromJson(json: any, dataInfo?: any, ...args: any[]): ccs.MovementData;
        /** Decodes xml data of bone's movement. */
        decodeMovementBone(movBoneXml: any, parentXml?: any, boneData?: ccs.BoneData, dataInfo?: any, ...args: any[]): ccs.MovementBoneData;
        /** Decodes json data of bone's movement. */
        decodeMovementBoneFromJson(json: any, dataInfo?: any, ...args: any[]): ccs.MovementBoneData;
        /** Decodes xml data of frame. */
        decodeFrame(frameXML: any, parentFrameXml?: any, boneData?: ccs.BoneData, dataInfo?: any, ...args: any[]): ccs.FrameData;
        /** Decodes json data of frame. */
        decodeFrameFromJson(json: any, dataInfo?: any, ...args: any[]): ccs.FrameData;
        /** Decodes xml data of texture */
        decodeTexture(textureXML: any, dataInfo?: any, ...args: any[]): ccs.TextureData;
        /** Decodes json data of Texture. */
        decodeTextureFromJson(json: any, ...args: any[]): ccs.TextureData;
        /** Decodes xml data of contour. */
        decodeContour(contourXML: any, dataInfo?: any, ...args: any[]): ccs.ContourData;
        /** Decodes json data of contour. */
        decodeContourFromJson(json: any, ...args: any[]): ccs.ContourData;
        /** Adds json armature data to armature data manager. */
        addDataFromJsonCache(dic: any, dataInfo?: any, ...args: any[]): any;
        /** Decodes json data of node. */
        decodeNodeFromJson(node: any, json?: any, dataInfo?: any, ...args: any[]): any;
        /** Adds xml armature data to armature data manager. */
        addDataFromXML(xml: any, dataInfo?: any, ...args: any[]): any;
        /** Adds json armature data to armature data manager. */
        addDataFromJson(filePath: string, dataInfo?: any, ...args: any[]): any;
        setPositionReadScale(scale: any, ...args: any[]): any;
        getPositionReadScale(...args: any[]): any;
        clear(...args: any[]): any;
    }
    function DataInfo(...args: any[]): any;
    const CONST_VERSION: any;
    const CONST_VERSION_2_0: any;
    const CONST_VERSION_COMBINED: any;
    const CONST_ARMATURES: any;
    const CONST_ARMATURE: any;
    const CONST_BONE: any;
    const CONST_DISPLAY: any;
    const CONST_ANIMATIONS: any;
    const CONST_ANIMATION: any;
    const CONST_MOVEMENT: any;
    const CONST_FRAME: any;
    const CONST_TEXTURE_ATLAS: any;
    const CONST_SUB_TEXTURE: any;
    const CONST_SKELETON: any;
    const CONST_A_NAME: any;
    const CONST_A_DURATION: any;
    const CONST_A_FRAME_INDEX: any;
    const CONST_A_DURATION_TO: any;
    const CONST_A_DURATION_TWEEN: any;
    const CONST_A_LOOP: any;
    const CONST_A_MOVEMENT_SCALE: any;
    const CONST_A_MOVEMENT_DELAY: any;
    const CONST_A_DISPLAY_INDEX: any;
    const CONST_A_PLIST: any;
    const CONST_A_PARENT: any;
    const CONST_A_SKEW_X: any;
    const CONST_A_SKEW_Y: any;
    const CONST_A_SCALE_X: any;
    const CONST_A_SCALE_Y: any;
    const CONST_A_Z: any;
    const CONST_A_EVENT: any;
    const CONST_A_SOUND: any;
    const CONST_A_SOUND_EFFECT: any;
    const CONST_A_TWEEN_EASING: any;
    const CONST_A_EASING_PARAM: any;
    const CONST_A_TWEEN_ROTATE: any;
    const CONST_A_IS_ARMATURE: any;
    const CONST_A_DISPLAY_TYPE: any;
    const CONST_A_MOVEMENT: any;
    const CONST_A_X: any;
    const CONST_A_Y: any;
    const CONST_A_COCOS2DX_X: any;
    const CONST_A_COCOS2DX_Y: any;
    const CONST_A_WIDTH: any;
    const CONST_A_HEIGHT: any;
    const CONST_A_PIVOT_X: any;
    const CONST_A_PIVOT_Y: any;
    const CONST_A_COCOS2D_PIVOT_X: any;
    const CONST_A_COCOS2D_PIVOT_Y: any;
    const CONST_A_BLEND_TYPE: any;
    const CONST_A_BLEND_SRC: any;
    const CONST_A_BLEND_DST: any;
    const CONST_A_ALPHA: any;
    const CONST_A_RED: any;
    const CONST_A_GREEN: any;
    const CONST_A_BLUE: any;
    const CONST_A_ALPHA_OFFSET: any;
    const CONST_A_RED_OFFSET: any;
    const CONST_A_GREEN_OFFSET: any;
    const CONST_A_BLUE_OFFSET: any;
    const CONST_A_COLOR_TRANSFORM: any;
    const CONST_A_TWEEN_FRAME: any;
    const CONST_CONTOUR: any;
    const CONST_CONTOUR_VERTEX: any;
    const CONST_FL_NAN: any;
    const CONST_FRAME_DATA: any;
    const CONST_MOVEMENT_BONE_DATA: any;
    const CONST_MOVEMENT_DATA: any;
    const CONST_ANIMATION_DATA: any;
    const CONST_DISPLAY_DATA: any;
    const CONST_SKIN_DATA: any;
    const CONST_BONE_DATA: any;
    const CONST_ARMATURE_DATA: any;
    const CONST_CONTOUR_DATA: any;
    const CONST_TEXTURE_DATA: any;
    const CONST_VERTEX_POINT: any;
    const CONST_COLOR_INFO: any;
    const CONST_CONFIG_FILE_PATH: any;
    const CONST_CONTENT_SCALE: any;
}
