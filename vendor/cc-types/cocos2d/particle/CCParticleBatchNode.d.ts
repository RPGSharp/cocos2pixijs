// Type declarations for src/cocos2d/particle/CCParticleBatchNode.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** <p> */
    class ParticleBatchNode {
        constructor(fileImage: string | cc.Texture2D, capacity?: number, ...args: any[]);
    }
    interface ParticleBatchNode extends cc.ParticleSystem {
        /** The used texture */
        texture: cc.Texture2D | HTMLImageElement | HTMLCanvasElement;
        /** The texture atlas used for drawing the quads */
        textureAtlas: cc.TextureAtlas;
        /** initializes the particle system with the name of a file on disk (for a list of supported formats look at the cc.Texture2D class), a capacity of particles */
        ctor(...args: any[]): any;
        /** initializes the particle system with cc.Texture2D, a capacity of particles */
        initWithTexture(texture: cc.Texture2D | HTMLImageElement | HTMLCanvasElement, capacity?: number, ...args: any[]): boolean;
        /** initializes the particle system with the name of a file on disk (for a list of supported formats look at the cc.Texture2D class), a capacity of particles */
        initWithFile(fileImage?: any, capacity?: any, ...args: any[]): any;
        /** initializes the particle system with the name of a file on disk (for a list of supported formats look at the cc.Texture2D class), a capacity of particles */
        init(fileImage?: any, capacity?: any, ...args: any[]): any;
        /** Add a child into the cc.ParticleBatchNode */
        addChild(child?: any, zOrder?: any, tag?: any, ...args: any[]): any;
        /** Inserts a child into the cc.ParticleBatchNode */
        insertChild(pSystem: cc.ParticleSystem, index?: number, ...args: any[]): any;
        removeChild(child?: any, cleanup?: any, ...args: any[]): any;
        /** Reorder will be done in this function, no "lazy" reorder to particles */
        reorderChild(child?: any, zOrder?: any, ...args: any[]): any;
        removeChildAtIndex(index: number, doCleanup?: boolean, ...args: any[]): any;
        removeAllChildren(doCleanup?: boolean, ...args: any[]): any;
        /** disables a particle by inserting a 0'd quad into the texture atlas */
        disableParticle(particleIndex: number, ...args: any[]): any;
        /** returns the used texture */
        getTexture(...args: any[]): cc.Texture2D;
        /** sets a new texture. it will be retained */
        setTexture(texture: cc.Texture2D, ...args: any[]): any;
        /** set the blending function used for the texture */
        setBlendFunc(src?: any, dst?: any, ...args: any[]): any;
        /** returns the blending function used for the texture */
        getBlendFunc(...args: any[]): cc.BlendFunc;
        /** return the texture atlas used for drawing the quads */
        getTextureAtlas(...args: any[]): cc.TextureAtlas;
        /** set the texture atlas used for drawing the quads */
        setTextureAtlas(textureAtlas: cc.TextureAtlas, ...args: any[]): any;
        visit(parent?: any, ...args: any[]): any;
    }
    /** paticle default capacity */
    const PARTICLE_DEFAULT_CAPACITY: number;
    namespace ParticleBatchNode {
        /** initializes the particle system with the name of a file on disk (for a list of supported formats look at the cc.Texture2D class), a capacity of particles
         * @deprecated since v3.0 please use new cc.ParticleBatchNode(filename, capacity) instead. */
        function create(fileImage: string | cc.Texture2D, capacity?: number, ...args: any[]): cc.ParticleBatchNode;
    }
}
