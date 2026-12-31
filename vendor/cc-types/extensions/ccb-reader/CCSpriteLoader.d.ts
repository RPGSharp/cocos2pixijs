// Type declarations for src/extensions/ccb-reader/CCSpriteLoader.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    class SpriteLoader {
        constructor(...args: any[]);
    }
    interface SpriteLoader extends cc.NodeLoader {
        onHandlePropTypeColor3(node: any, parent?: any, propertyName?: any, ccColor3B?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeByte(node: any, parent?: any, propertyName?: any, byteValue?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeBlendFunc(node: any, parent?: any, propertyName?: any, ccbBlendFunc?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeSpriteFrame(node: any, parent?: any, propertyName?: any, ccSpriteFrame?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeFlip(node: any, parent?: any, propertyName?: any, flip?: any, ccbReader?: any, ...args: any[]): any;
    }
    class LayerLoader {
        constructor(...args: any[]);
    }
    interface LayerLoader extends cc.NodeLoader {
        onHandlePropTypeCheck(node: any, parent?: any, propertyName?: any, check?: any, ccbReader?: any, ...args: any[]): any;
    }
    class LayerColorLoader {
        constructor(...args: any[]);
    }
    interface LayerColorLoader extends cc.LayerLoader {
        onHandlePropTypeColor3(node: any, parent?: any, propertyName?: any, ccColor3B?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeByte(node: any, parent?: any, propertyName?: any, byteValue?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeBlendFunc(node: any, parent?: any, propertyName?: any, ccBlendFunc?: any, ccbReader?: any, ...args: any[]): any;
    }
    class LayerGradientLoader {
        constructor(...args: any[]);
    }
    interface LayerGradientLoader extends cc.LayerLoader {
        onHandlePropTypeColor3(node: any, parent?: any, propertyName?: any, ccColor3B?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeByte(node: any, parent?: any, propertyName?: any, byteValue?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypePoint(node: any, parent?: any, propertyName?: any, point?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeBlendFunc(node: any, parent?: any, propertyName?: any, ccBlendFunc?: any, ccbReader?: any, ...args: any[]): any;
    }
    class MenuLoader {
        constructor(...args: any[]);
    }
    interface MenuLoader extends cc.LayerLoader {}
    class MenuItemLoader {
        constructor(...args: any[]);
    }
    interface MenuItemLoader extends cc.NodeLoader {
        onHandlePropTypeBlock(node: any, parent?: any, propertyName?: any, blockData?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeCheck(node: any, parent?: any, propertyName?: any, check?: any, ccbReader?: any, ...args: any[]): any;
    }
    class MenuItemImageLoader {
        constructor(...args: any[]);
    }
    interface MenuItemImageLoader extends cc.MenuItemLoader {
        onHandlePropTypeSpriteFrame(node: any, parent?: any, propertyName?: any, spriteFrame?: any, ccbReader?: any, ...args: any[]): any;
    }
    class LabelTTFLoader {
        constructor(...args: any[]);
    }
    interface LabelTTFLoader extends cc.NodeLoader {
        onHandlePropTypeColor3(node: any, parent?: any, propertyName?: any, ccColor3B?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeByte(node: any, parent?: any, propertyName?: any, byteValue?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeBlendFunc(node: any, parent?: any, propertyName?: any, ccBlendFunc?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeFontTTF(node: any, parent?: any, propertyName?: any, fontTTF?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeText(node: any, parent?: any, propertyName?: any, textValue?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeFloatScale(node: any, parent?: any, propertyName?: any, floatScale?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeIntegerLabeled(node: any, parent?: any, propertyName?: any, integerLabeled?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeSize(node: any, parent?: any, propertyName?: any, size?: any, ccbReader?: any, ...args: any[]): any;
    }
    class LabelBMFontLoader {
        constructor(...args: any[]);
    }
    interface LabelBMFontLoader extends cc.NodeLoader {
        onHandlePropTypeColor3(node: any, parent?: any, propertyName?: any, ccColor3B?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeByte(node: any, parent?: any, propertyName?: any, byteValue?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeBlendFunc(node: any, parent?: any, propertyName?: any, ccBlendFunc?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeFntFile(node: any, parent?: any, propertyName?: any, fntFile?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeText(node: any, parent?: any, propertyName?: any, textValue?: any, ccbReader?: any, ...args: any[]): any;
    }
    class ParticleSystemLoader {
        constructor(...args: any[]);
    }
    interface ParticleSystemLoader extends cc.NodeLoader {
        onHandlePropTypeIntegerLabeled(node: any, parent?: any, propertyName?: any, integerLabeled?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypePoint(node: any, parent?: any, propertyName?: any, point?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeFloat(node: any, parent?: any, propertyName?: any, floatValue?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeInteger(node: any, parent?: any, propertyName?: any, integerValue?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeFloatVar(node: any, parent?: any, propertyName?: any, floatVar?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeColor4FVar(node: any, parent?: any, propertyName?: any, ccColor4FVar?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeBlendFunc(node: any, parent?: any, propertyName?: any, ccBlendFunc?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeTexture(node: any, parent?: any, propertyName?: any, ccTexture2D?: any, ccbReader?: any, ...args: any[]): any;
    }
    namespace SpriteLoader {
        function loader(...args: any[]): any;
    }
    namespace LayerLoader {
        function loader(...args: any[]): any;
    }
    namespace LayerColorLoader {
        function loader(...args: any[]): any;
    }
    namespace LayerGradientLoader {
        function loader(...args: any[]): any;
    }
    namespace MenuLoader {
        function loader(...args: any[]): any;
    }
    namespace MenuItemImageLoader {
        function loader(...args: any[]): any;
    }
    namespace LabelTTFLoader {
        function loader(...args: any[]): any;
    }
    namespace LabelBMFontLoader {
        function loader(...args: any[]): any;
    }
    namespace ParticleSystemLoader {
        function loader(...args: any[]): any;
    }
}
