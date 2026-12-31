// Type declarations for src/cocos2d/physics/CCPhysicsSprite.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    class PhysicsSprite {
        constructor(...args: any[]);
    }
    interface PhysicsSprite {
        body: any;
        dirty: boolean;
    }
    namespace PhysicsSprite {
        /** Create a PhysicsSprite with filename and rect
         * @deprecated since v3.0, please use new cc.PhysicsSprite(fileName, rect) instead */
        function create(fileName: string | cc.Texture2D | cc.SpriteFrame, rect?: cc.Rect, ...args: any[]): cc.PhysicsSprite;
        /** @deprecated since v3.0, please use new cc.PhysicsSprite(spriteFrameName) instead */
        const createWithSpriteFrameName: Function;
        /** @deprecated since v3.0, please use new cc.PhysicsSprite(spriteFrame) instead */
        const createWithSpriteFrame: Function;
        const _className: any;
    }
}
