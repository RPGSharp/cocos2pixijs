// Type declarations for src/extensions/ccb-reader/CCControlLoader.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    class BuilderFileLoader {
        constructor(...args: any[]);
    }
    interface BuilderFileLoader extends cc.NodeLoader {
        onHandlePropTypeCCBFile(node: any, parent?: any, propertyName?: any, ccbFileNode?: any, ccbReader?: any, ...args: any[]): any;
    }
    class ControlLoader {
        constructor(...args: any[]);
    }
    interface ControlLoader extends cc.NodeLoader {
        onHandlePropTypeBlockCCControl(node: any, parent?: any, propertyName?: any, blockCCControlData?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeCheck(node: any, parent?: any, propertyName?: any, check?: any, ccbReader?: any, ...args: any[]): any;
    }
    class ControlButtonLoader {
        constructor(...args: any[]);
    }
    interface ControlButtonLoader extends cc.ControlLoader {
        onHandlePropTypeCheck(node: any, parent?: any, propertyName?: any, check?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeString(node: any, parent?: any, propertyName?: any, stringValue?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeFontTTF(node: any, parent?: any, propertyName?: any, fontTTF?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeFloatScale(node: any, parent?: any, propertyName?: any, floatScale?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypePoint(node: any, parent?: any, propertyName?: any, point?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeSize(node: any, parent?: any, propertyName?: any, size?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeSpriteFrame(node: any, parent?: any, propertyName?: any, spriteFrame?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeColor3(node: any, parent?: any, propertyName?: any, ccColor3B?: any, ccbReader?: any, ...args: any[]): any;
    }
    class ScrollViewLoader {
        constructor(...args: any[]);
    }
    interface ScrollViewLoader extends cc.NodeLoader {
        onHandlePropTypeSize(node: any, parent?: any, propertyName?: any, size?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeCCBFile(node: any, parent?: any, propertyName?: any, ccbFileNode?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeCheck(node: any, parent?: any, propertyName?: any, check?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeFloat(node: any, parent?: any, propertyName?: any, floatValue?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeIntegerLabeled(node: any, parent?: any, propertyName?: any, integerLabeled?: any, ccbReader?: any, ...args: any[]): any;
    }
    class Scale9SpriteLoader {
        constructor(...args: any[]);
    }
    interface Scale9SpriteLoader extends cc.NodeLoader {
        onHandlePropTypeColor3(node: any, parent?: any, propertyName?: any, ccColor3B?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeByte(node: any, parent?: any, propertyName?: any, byteValue?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeBlendFunc(node: any, parent?: any, propertyName?: any, ccBlendFunc?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeSpriteFrame(node: any, parent?: any, propertyName?: any, spriteFrame?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeSize(node: any, parent?: any, propertyName?: any, size?: any, ccbReader?: any, ...args: any[]): any;
        onHandlePropTypeFloat(node: any, parent?: any, propertyName?: any, floatValue?: any, ccbReader?: any, ...args: any[]): any;
    }
    namespace BuilderFileLoader {
        function loader(...args: any[]): any;
    }
    namespace ControlButtonLoader {
        function loader(...args: any[]): any;
    }
    namespace ScrollViewLoader {
        function loader(...args: any[]): any;
    }
    namespace Scale9SpriteLoader {
        function loader(...args: any[]): any;
    }
}
