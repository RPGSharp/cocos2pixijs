// Type declarations for src/cocos2d/particle/CCParticleExamples.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** A fire particle system */
    class ParticleFire {
        constructor(...args: any[]);
    }
    interface ParticleFire extends cc.ParticleSystem {
        /** <p>The cc.ParticleFire's constructor. <br/> */
        ctor(...args: any[]): any;
        /** initialize a fire particle system with number Of Particles */
        initWithTotalParticles(numberOfParticles: number, ...args: any[]): boolean;
    }
    /** A fireworks particle system */
    class ParticleFireworks {
        constructor(...args: any[]);
    }
    interface ParticleFireworks extends cc.ParticleSystem {
        /** <p>The cc.ParticleFireworks's constructor. <br/> */
        ctor(...args: any[]): any;
        /** initialize a fireworks particle system with number Of Particles */
        initWithTotalParticles(numberOfParticles: number, ...args: any[]): boolean;
    }
    /** A sun particle system */
    class ParticleSun {
        constructor(...args: any[]);
    }
    interface ParticleSun extends cc.ParticleSystem {
        /** <p>The cc.ParticleSun's constructor. <br/> */
        ctor(...args: any[]): any;
        /** initialize a sun particle system with number Of Particles */
        initWithTotalParticles(numberOfParticles: number, ...args: any[]): boolean;
    }
    /** A galaxy particle system */
    class ParticleGalaxy {
        constructor(...args: any[]);
    }
    interface ParticleGalaxy extends cc.ParticleSystem {
        /** <p>The cc.ParticleGalaxy's constructor. <br/> */
        ctor(...args: any[]): any;
        /** initialize a galaxy particle system with number Of Particles */
        initWithTotalParticles(numberOfParticles: number, ...args: any[]): boolean;
    }
    /** A flower particle system */
    class ParticleFlower {
        constructor(...args: any[]);
    }
    interface ParticleFlower extends cc.ParticleSystem {
        /** <p>The cc.ParticleFlower's constructor. <br/> */
        ctor(...args: any[]): any;
        /** initialize a flower particle system with number Of Particles */
        initWithTotalParticles(numberOfParticles: number, ...args: any[]): boolean;
    }
    /** A meteor particle system */
    class ParticleMeteor {
        constructor(...args: any[]);
    }
    interface ParticleMeteor extends cc.ParticleSystem {
        /** <p>The cc.ParticleMeteor's constructor. <br/> */
        ctor(...args: any[]): any;
        /** initialize a meteor particle system with number Of Particles */
        initWithTotalParticles(numberOfParticles: number, ...args: any[]): boolean;
    }
    /** A spiral particle system */
    class ParticleSpiral {
        constructor(...args: any[]);
    }
    interface ParticleSpiral extends cc.ParticleSystem {
        /** <p>The cc.ParticleSpiral's constructor. <br/> */
        ctor(...args: any[]): any;
        /** initialize a spiral particle system with number Of Particles */
        initWithTotalParticles(numberOfParticles: number, ...args: any[]): boolean;
    }
    /** An explosion particle system */
    class ParticleExplosion {
        constructor(...args: any[]);
    }
    interface ParticleExplosion extends cc.ParticleSystem {
        /** <p>The cc.ParticleExplosion's constructor. <br/> */
        ctor(...args: any[]): any;
        /** initialize an explosion particle system with number Of Particles */
        initWithTotalParticles(numberOfParticles: number, ...args: any[]): boolean;
    }
    /** A smoke particle system */
    class ParticleSmoke {
        constructor(...args: any[]);
    }
    interface ParticleSmoke extends cc.ParticleSystem {
        /** <p>The cc.ParticleSmoke's constructor. <br/> */
        ctor(...args: any[]): any;
        /** initialize a smoke particle system with number Of Particles */
        initWithTotalParticles(numberOfParticles: number, ...args: any[]): boolean;
    }
    /** A snow particle system */
    class ParticleSnow {
        constructor(...args: any[]);
    }
    interface ParticleSnow extends cc.ParticleSystem {
        /** <p>The cc.ParticleSnow's constructor. <br/> */
        ctor(...args: any[]): any;
        /** initialize a snow particle system with number Of Particles */
        initWithTotalParticles(numberOfParticles: number, ...args: any[]): boolean;
    }
    /** A rain particle system */
    class ParticleRain {
        constructor(...args: any[]);
    }
    interface ParticleRain extends cc.ParticleSystem {
        /** <p>The cc.ParticleRain's constructor. <br/> */
        ctor(...args: any[]): any;
        /** initialize a rain particle system with number Of Particles */
        initWithTotalParticles(numberOfParticles: number, ...args: any[]): boolean;
    }
    namespace ParticleFire {
        /** Create a fire particle system
         * @deprecated since v3.0 please use new cc.ParticleFire() instead */
        function create(...args: any[]): cc.ParticleFire;
    }
    namespace ParticleFireworks {
        /** Create a fireworks particle system
         * @deprecated since v3.0 please use new cc.ParticleFireworks() instead. */
        function create(...args: any[]): cc.ParticleFireworks;
    }
    namespace ParticleSun {
        /** Create a sun particle system
         * @deprecated since v3.0 please use new cc.ParticleSun() instead. */
        function create(...args: any[]): cc.ParticleSun;
    }
    namespace ParticleGalaxy {
        /** Create a galaxy particle system
         * @deprecated since v3.0 please use new cc.OarticleGalaxy() instead. */
        function create(...args: any[]): cc.ParticleGalaxy;
    }
    namespace ParticleFlower {
        /** Create a flower particle system
         * @deprecated since v3.0 please use new cc.ParticleFlower() instead. */
        function create(...args: any[]): cc.ParticleFlower;
    }
    namespace ParticleMeteor {
        /** Create a meteor particle system
         * @deprecated since v3.0 please use new cc.ParticleMeteor() instead. */
        function create(...args: any[]): cc.ParticleMeteor;
    }
    namespace ParticleSpiral {
        /** Create a spiral particle system
         * @deprecated since v3.0 please use new cc.ParticleSpiral() instead. */
        function create(...args: any[]): cc.ParticleSpiral;
    }
    namespace ParticleExplosion {
        /** Create an explosion particle system
         * @deprecated since v3.0 please use new cc.ParticleExplosion() instead. */
        function create(...args: any[]): cc.ParticleExplosion;
    }
    namespace ParticleSmoke {
        /** Create a smoke particle system
         * @deprecated since v3.0 please use new cc.ParticleSmoke() instead. */
        function create(...args: any[]): cc.ParticleSmoke;
    }
    namespace ParticleSnow {
        /** Create a snow particle system
         * @deprecated since v3.0 please use new cc.ParticleSnow() instead. */
        function create(...args: any[]): cc.ParticleSnow;
    }
    namespace ParticleRain {
        /** Create a rain particle system
         * @deprecated since v3.0 please use cc.ParticleRain() instead. */
        function create(...args: any[]): cc.ParticleRain;
    }
}
