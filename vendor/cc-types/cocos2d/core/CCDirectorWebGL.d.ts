// Type declarations for src/cocos2d/core/CCDirectorWebGL.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** OpenGL projection protocol */
    class DirectorDelegate {
        constructor(...args: any[]);
    }
    interface DirectorDelegate extends cc.Class {
        /** Called by CCDirector when the projection is updated, and "custom" projection is used */
        updateProjection(...args: any[]): any;
    }
}
