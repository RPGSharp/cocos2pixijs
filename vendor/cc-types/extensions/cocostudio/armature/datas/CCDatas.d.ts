// Type declarations for src/extensions/cocostudio/armature/datas/CCDatas.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccs {
    /** <p> */
    class BaseData {
        constructor(...args: any[]);
    }
    interface BaseData {
        /** x */
        x: number;
        /** y */
        y: number;
        /** zOrder */
        zOrder: number;
        /** skewX */
        skewX: number;
        /** skewY */
        skewY: number;
        /** scaleX */
        scaleX: number;
        /** scaleY */
        scaleY: number;
        /** tween Rotate */
        tweenRotate: number;
        /** is Use Color Info */
        isUseColorInfo: number;
        /** r of color */
        r: number;
        /** g of color */
        g: number;
        /** b of color */
        b: number;
        /** a of color */
        a: number;
        /** Construction of ccs.BaseData */
        ctor(...args: any[]): any;
        /** Copy data from node */
        copy(node: ccs.BaseData, ...args: any[]): any;
        /** Sets color to base data. */
        setColor(color: cc.Color, ...args: any[]): any;
        /** Returns the color of ccs.BaseData */
        getColor(...args: any[]): cc.Color;
        /** Calculate two baseData's between value(to - from) and set to self */
        subtract(from: ccs.BaseData, to?: ccs.BaseData, limit?: boolean, ...args: any[]): any;
    }
    /** The class use for save display data. */
    class DisplayData {
        constructor(...args: any[]);
    }
    interface DisplayData {
        /** the display type */
        displayType: number;
        /** the display name */
        displayName: string;
        /** Construction of ccs.DisplayData */
        ctor(...args: any[]): any;
        /** Changes display name to texture type */
        changeDisplayToTexture(displayName: string, ...args: any[]): string;
        /** copy data */
        copy(displayData: ccs.DisplayData, ...args: any[]): any;
    }
    /** The sprite display data class. */
    class SpriteDisplayData {
        constructor(...args: any[]);
    }
    interface SpriteDisplayData extends ccs.DisplayData {
        /** the skin data */
        skinData: ccs.BaseData;
        /** Construction of ccs.SpriteDisplayData */
        ctor(...args: any[]): any;
        /** copy data */
        copy(displayData?: any, ...args: any[]): any;
    }
    /** The armature display data class */
    class ArmatureDisplayData {
        constructor(...args: any[]);
    }
    interface ArmatureDisplayData extends ccs.DisplayData {
        /** Construction of ccs.ArmatureDisplayData */
        ctor(...args: any[]): any;
    }
    /** The particle display data class. */
    class ParticleDisplayData {
        constructor(...args: any[]);
    }
    interface ParticleDisplayData extends ccs.DisplayData {
        /** Construction of ccs.ParticleDisplayData */
        ctor(...args: any[]): any;
    }
    /** <p> */
    class BoneData {
        constructor(...args: any[]);
    }
    interface BoneData extends ccs.BaseData {
        /** the display data list */
        displayDataList: any[];
        /** the name of Bone */
        name: string;
        /** the parent name of bone */
        parentName: string;
        /** the bone transform data */
        boneDataTransform: cc.AffineTransform;
        /** Construction of ccs.BoneData */
        ctor(...args: any[]): any;
        /** Initializes a ccs.BoneData */
        init(...args: any[]): any;
        /** Adds display data to list */
        addDisplayData(displayData: ccs.DisplayData, ...args: any[]): any;
        /** Returns display data with index. */
        getDisplayData(index: number, ...args: any[]): ccs.DisplayData;
    }
    /** <p> */
    class ArmatureData {
        constructor(...args: any[]);
    }
    interface ArmatureData {
        /** the bone data dictionary */
        boneDataDic: any;
        /** the name of armature data */
        name: string;
        /** the data version of armature data */
        dataVersion: number;
        /** Construction of ccs.ArmatureData */
        ctor(...args: any[]): any;
        /** Initializes a ccs.ArmatureData */
        init(...args: any[]): any;
        /** Adds bone data to dictionary */
        addBoneData(boneData: ccs.BoneData, ...args: any[]): any;
        /** Gets bone data dictionary */
        getBoneDataDic(...args: any[]): any;
        /** Gets bone data by bone name */
        getBoneData(boneName: string, ...args: any[]): ccs.BoneData;
    }
    /** FrameData saved the frame data needed for armature animation in this Armature. */
    class FrameData {
        constructor(...args: any[]);
    }
    interface FrameData extends ccs.BaseData {
        /** the duration of frame */
        duration: number;
        /** the easing type of frame */
        tweenEasing: number;
        /** the count of easing parameters. */
        easingParamNumber: number;
        /** the dictionary of easing parameters. */
        easingParams: any;
        /** the display renderer index. */
        displayIndex: number;
        /** the movement name. */
        movement: string;
        /** the event name */
        event: string;
        /** the sound path. */
        sound: string;
        /** the sound effect path. */
        soundEffect: string;
        /** the blendFunc of frame. */
        blendFunc: any;
        /** the frame ID of frame */
        frameID: number;
        /** the flag which frame whether is tween. */
        isTween: boolean;
        /** Construction of ccs.FrameData. */
        ctor(...args: any[]): any;
        /** copy data */
        copy(frameData?: any, ...args: any[]): any;
    }
    /** MovementBoneData saved the name, delay, frame list of Bone's movement. */
    class MovementBoneData {
        constructor(...args: any[]);
    }
    interface MovementBoneData {
        /** the delay of bone's movement. */
        delay: number;
        /** the scale of bone's movement. */
        scale: number;
        /** the duration of bone's movement. */
        duration: number;
        /** the frame list of bone's movement. */
        frameList: any[];
        /** the name of bone's movement. */
        name: string;
        /** Construction of ccs.MovementBoneData. */
        ctor(...args: any[]): any;
        /** Initializes a ccs.MovementBoneData. */
        init(...args: any[]): any;
        /** Adds frame data to frame list. */
        addFrameData(frameData: ccs.FrameData, ...args: any[]): any;
        /** Gets frame data by Index. */
        getFrameData(index: number, ...args: any[]): ccs.FrameData;
    }
    /** The movement data information of Cocos Armature. */
    class MovementData {
        constructor(...args: any[]);
    }
    interface MovementData {
        name: any;
        duration: any;
        scale: any;
        /** Change to this movement will last durationTo frames. Use this effect can avoid too suddenly changing. */
        durationTo: any;
        /** This is different from duration, durationTween contain tween effect. */
        durationTween: any;
        loop: any;
        /** Which tween easing effect the movement use */
        tweenEasing: any;
        movBoneDataDic: any;
        /** add a movement bone data to dictionary */
        addMovementBoneData(movBoneData: ccs.MovementBoneData, ...args: any[]): any;
        /** add a movement bone data from dictionary by name */
        getMovementBoneData(boneName: any, ...args: any[]): ccs.MovementBoneData;
    }
    /** <p> */
    class AnimationData {
        constructor(...args: any[]);
    }
    interface AnimationData {
        movementDataDic: any;
        movementNames: any;
        name: any;
        /** adds movement data to the movement data dictionary */
        addMovement(moveData: ccs.MovementData, ...args: any[]): any;
        /** gets movement data from movement data dictionary */
        getMovement(moveName: string, ...args: any[]): ccs.MovementData;
        /** gets the count of movement data dictionary */
        getMovementCount(...args: any[]): number;
    }
    /** contour vertex */
    class ContourVertex2 {
        constructor(x: number, y?: number, ...args: any[]);
    }
    interface ContourVertex2 {
        x: any;
        y: any;
    }
    /** The Contour data information of Cocos Armature. */
    class ContourData {
        constructor(...args: any[]);
    }
    interface ContourData {
        vertexList: any;
        /** add a vertex object to vertex list */
        addVertex(p: cc.Point, ...args: any[]): any;
        init(...args: any[]): any;
    }
    /** The texture data information of Cocos Armature */
    class TextureData {
        constructor(...args: any[]);
    }
    interface TextureData {
        height: any;
        width: any;
        pivotX: any;
        pivotY: any;
        name: any;
        contourDataList: any;
        /** Adds a contourData to contourDataList */
        addContourData(contourData: ccs.ContourData, ...args: any[]): any;
        /** gets a contourData from contourDataList by index */
        getContourData(index: number, ...args: any[]): ccs.ContourData;
        init(...args: any[]): any;
    }
    /** The value of the blend type of normal */
    const BLEND_TYPE_NORMAL: number;
    /** The value of the blend type of layer */
    const BLEND_TYPE_LAYER: number;
    /** The value of the blend type of darken */
    const BLEND_TYPE_DARKEN: number;
    /** The value of the blend type of multiply */
    const BLEND_TYPE_MULTIPLY: number;
    /** The value of the blend type of lighten */
    const BLEND_TYPE_LIGHTEN: number;
    /** The value of the blend type of screen */
    const BLEND_TYPE_SCREEN: number;
    /** The value of the blend type of overlay */
    const BLEND_TYPE_OVERLAY: number;
    /** The value of the blend type of highlight */
    const BLEND_TYPE_HIGHLIGHT: number;
    /** The value of the blend type of add */
    const BLEND_TYPE_ADD: number;
    /** The value of the blend type of subtract */
    const BLEND_TYPE_SUBTRACT: number;
    /** The value of the blend type of difference */
    const BLEND_TYPE_DIFFERENCE: number;
    /** The value of the blend type of invert */
    const BLEND_TYPE_INVERT: number;
    /** The value of the blend type of alpha */
    const BLEND_TYPE_ALPHA: number;
    /** The value of the blend type of erase */
    const BLEND_TYPE_ERASE: number;
    /** The Sprite flag of display render type. */
    const DISPLAY_TYPE_SPRITE: number;
    /** The Armature flag of display render type. */
    const DISPLAY_TYPE_ARMATURE: number;
    /** The Particle flag of display render type. */
    const DISPLAY_TYPE_PARTICLE: number;
    const DISPLAY_TYPE_MAX: any;
}
