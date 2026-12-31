// Type declarations for src/extensions/ccb-reader/CCNodeLoader.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    class NodeLoader {
        constructor(...args: any[]);
    }
    interface NodeLoader extends cc.Class {
        ctor(...args: any[]): any;
        loadCCNode(parent: any, ccbReader?: any, ...args: any[]): any;
        parseProperties(node: any, parent?: any, ccbReader?: any, ...args: any[]): any;
        getCustomProperties(...args: any[]): any;
        parsePropTypePosition(node: any, parent?: any, ccbReader?: any, propertyName?: any, ...args: any[]): any;
        parsePropTypePoint(node: any, parent?: any, ccbReader?: any, ...args: any[]): any;
        parsePropTypePointLock(node: any, parent?: any, ccbReader?: any, ...args: any[]): any;
        parsePropTypeSize(node: any, parent?: any, ccbReader?: any, ...args: any[]): any;
        parsePropTypeScaleLock(node: any, parent?: any, ccbReader?: any, propertyName?: any, ...args: any[]): any;
        parsePropTypeFloat(node: any, parent?: any, ccbReader?: any, ...args: any[]): any;
        parsePropTypeDegrees(node: any, parent?: any, ccbReader?: any, propertyName?: any, ...args: any[]): any;
        parsePropTypeFloatScale(node: any, parent?: any, ccbReader?: any, ...args: any[]): any;
        parsePropTypeInteger(node: any, parent?: any, ccbReader?: any, ...args: any[]): any;
        parsePropTypeIntegerLabeled(node: any, parent?: any, ccbReader?: any, ...args: any[]): any;
        parsePropTypeFloatVar(node: any, parent?: any, ccbReader?: any, ...args: any[]): any;
        parsePropTypeCheck(node: any, parent?: any, ccbReader?: any, propertyName?: any, ...args: any[]): any;
        parsePropTypeSpriteFrame(node: any, parent?: any, ccbReader?: any, propertyName?: any, ...args: any[]): any;
        parsePropTypeAnimation(node: any, parent?: any, ccbReader?: any, ...args: any[]): any;
        parsePropTypeTexture(node: any, parent?: any, ccbReader?: any, ...args: any[]): any;
        parsePropTypeByte(node: any, parent?: any, ccbReader?: any, propertyName?: any, ...args: any[]): any;
        parsePropTypeColor3(node: any, parent?: any, ccbReader?: any, propertyName?: any, ...args: any[]): any;
        parsePropTypeColor4FVar(node: any, parent?: any, ccbReader?: any, ...args: any[]): any;
        parsePropTypeFlip(node: any, parent?: any, ccbReader?: any, ...args: any[]): any;
        parsePropTypeBlendFunc(node: any, parent?: any, ccbReader?: any, ...args: any[]): any;
        parsePropTypeFntFile(node: any, parent?: any, ccbReader?: any, ...args: any[]): any;
        parsePropTypeString(node: any, parent?: any, ccbReader?: any, ...args: any[]): any;
        parsePropTypeText(node: any, parent?: any, ccbReader?: any, ...args: any[]): any;
        parsePropTypeFontTTF(node: any, parent?: any, ccbReader?: any, ...args: any[]): any;
        parsePropTypeBlock(node: any, parent?: any, ccbReader?: any, ...args: any[]): any;
        parsePropTypeBlockCCControl(node: any, parent?: any, ccbReader?: any, ...args: any[]): any;
        parsePropTypeCCBFile(node: any, parent?: any, ccbReader?: any, ...args: any[]): any;
        parsePropTypeFloatXY(node: any, parent?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypePosition(node: any, parent?: any, propertyName?: any, position?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypePoint(node: any, parent?: any, propertyName?: any, position?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypePointLock(node: any, parent?: any, propertyName?: any, pointLock?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeSize(node: any, parent?: any, propertyName?: any, sizeValue?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeScaleLock(node: any, parent?: any, propertyName?: any, scaleLock?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeFloatXY(node: any, parent?: any, propertyName?: any, xy?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeFloat(node: any, parent?: any, propertyName?: any, floatValue?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeDegrees(node: any, parent?: any, propertyName?: any, degrees?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeFloatScale(node: any, parent?: any, propertyName?: any, floatScale?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeInteger(node: any, parent?: any, propertyName?: any, integer?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeIntegerLabeled(node: any, parent?: any, propertyName?: any, integerLabeled?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeFloatVar(node: any, parent?: any, propertyName?: any, floatVar?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeCheck(node: any, parent?: any, propertyName?: any, check?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeSpriteFrame(node: any, parent?: any, propertyName?: any, spriteFrame?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeAnimation(node: any, parent?: any, propertyName?: any, ccAnimation?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeTexture(node: any, parent?: any, propertyName?: any, ccTexture2D?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeByte(node: any, parent?: any, propertyName?: any, byteValue?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeColor3(node: any, parent?: any, propertyName?: any, ccColor3B?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeColor4FVar(node: any, parent?: any, propertyName?: any, ccColor4FVar?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeFlip(node: any, parent?: any, propertyName?: any, flip?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeBlendFunc(node: any, parent?: any, propertyName?: any, ccBlendFunc?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeFntFile(node: any, parent?: any, propertyName?: any, fntFile?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeString(node: any, parent?: any, propertyName?: any, strValue?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeText(node: any, parent?: any, propertyName?: any, textValue?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeFontTTF(node: any, parent?: any, propertyName?: any, fontTTF?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeBlock(node: any, parent?: any, propertyName?: any, blockData?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeBlockCCControl(node: any, parent?: any, propertyName?: any, blockCCControlData?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeCCBFile(node: any, parent?: any, propertyName?: any, ccbFileNode?: any, ccbReader?: any, ...args: any[]): any;
    }
    namespace NodeLoader {
        function loader(...args: any[]): any;
    }
}
