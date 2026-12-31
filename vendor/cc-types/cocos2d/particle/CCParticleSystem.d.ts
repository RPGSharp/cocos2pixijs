// Type declarations for src/cocos2d/particle/CCParticleSystem.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** Structure that contains the values of each particle */
    class Particle {
        constructor(pos?: cc.Point, startPos?: cc.Point, color?: cc.Color, deltaColor?: cc.Color, size?: cc.Size, deltaSize?: cc.Size, rotation?: number, deltaRotation?: number, timeToLive?: number, atlasIndex?: number, modeA?: cc.Particle.ModeA, modeB?: cc.Particle.ModeA, ...args: any[]);
    }
    interface Particle {
        pos: any;
        startPos: any;
        color: any;
        deltaColor: any;
        size: any;
        deltaSize: any;
        rotation: any;
        deltaRotation: any;
        timeToLive: any;
        atlasIndex: any;
        modeA: any;
        modeB: any;
        isChangeColor: any;
        drawPos: any;
    }
    /** <p> */
    class ParticleSystem {
        constructor(...args: any[]);
    }
    interface ParticleSystem extends cc.Node {
        /** Indicate whether the alpha value modify color. */
        opacityModifyRGB: boolean;
        /** Weak reference to the sprite batch node. */
        batchNode: cc.SpriteBatchNode;
        /** <@readonly> Indicate whether the particle system is activated. */
        active: boolean;
        /** ShapeType of ParticleSystem : cc.ParticleSystem.BALL_SHAPE | cc.ParticleSystem.STAR_SHAPE. */
        shapeType: number;
        /** Index of system in batch node array. */
        atlasIndex: number;
        /** Current quantity of particles that are being simulated. */
        particleCount: number;
        /** How many seconds the emitter wil run. -1 means 'forever' */
        duration: number;
        /** Source position of the emitter. */
        sourcePos: cc.Point;
        /** Variation of source position. */
        posVar: cc.Point;
        /** Life of each particle setter. */
        life: number;
        /** Variation of life. */
        lifeVar: number;
        /** Angle of each particle setter. */
        angle: number;
        /** Variation of angle of each particle setter. */
        angleVar: number;
        /** Start size in pixels of each particle. */
        startSize: number;
        /** Variation of start size in pixels. */
        startSizeVar: number;
        /** End size in pixels of each particle. */
        endSize: number;
        /** Variation of end size in pixels. */
        endSizeVar: number;
        /** Start angle of each particle. */
        startSpin: number;
        /** Variation of start angle. */
        startSpinVar: number;
        /** End angle of each particle. */
        endSpin: number;
        /** Variation of end angle. */
        endSpinVar: number;
        /** Gravity of the emitter. */
        gravity: cc.Point;
        /** Speed of the emitter. */
        speed: cc.Point;
        /** Variation of the speed. */
        speedVar: cc.Point;
        /** Tangential acceleration of each particle. Only available in 'Gravity' mode. */
        tangentialAccel: number;
        /** Variation of the tangential acceleration. */
        tangentialAccelVar: number;
        /** Indicate whether the rotation of each particle equals to its direction. Only available in 'Gravity' mode. */
        rotationIsDir: boolean;
        /** Starting radius of the particles. Only available in 'Radius' mode. */
        startRadius: number;
        /** Variation of the starting radius. */
        startRadiusVar: number;
        /** Ending radius of the particles. Only available in 'Radius' mode. */
        endRadius: number;
        /** Variation of the ending radius. */
        endRadiusVar: number;
        /** Number of degress to rotate a particle around the source pos per second. Only available in 'Radius' mode. */
        rotatePerS: number;
        /** Variation of the degress to rotate a particle around the source pos per second. */
        rotatePerSVar: number;
        /** Start color of each particle. */
        startColor: cc.Color;
        /** Variation of the start color. */
        startColorVar: cc.Color;
        /** Ending color of each particle. */
        endColor: cc.Color;
        /** Variation of the end color. */
        endColorVar: cc.Color;
        /** Emission rate of the particles. */
        emissionRate: number;
        /** Emitter modes: CCParticleSystem.MODE_GRAVITY: uses gravity, speed, radial and tangential acceleration; CCParticleSystem.MODE_RADIUS: uses radius movement + rotation. */
        emitterMode: number;
        /** Particles movement type: cc.ParticleSystem.TYPE_FREE | cc.ParticleSystem.TYPE_GROUPED. */
        positionType: number;
        /** Maximum particles of the system. */
        totalParticles: number;
        /** Indicate whether the node will be auto-removed when it has no particles left. */
        autoRemoveOnFinish: boolean;
        /** Texture of Particle System. */
        texture: cc.Texture2D | HTMLImageElement | HTMLCanvasElement;
        drawMode: number;
        radialAccel: number;
        radialAccelVar: number;
        /** ********variables************* */
        ctor(...args: any[]): any;
        /** This is a hack function for performance, it's only available on Canvas mode. <br/> */
        ignoreColor(ignore: any, ...args: any[]): any;
        /** <p> initializes the texture with a rectangle measured Points<br/> */
        initTexCoordsWithRect(pointRect: cc.Rect, ...args: any[]): any;
        /** return weak reference to the cc.SpriteBatchNode that renders the cc.Sprite */
        getBatchNode(...args: any[]): cc.ParticleBatchNode;
        /** set weak reference to the cc.SpriteBatchNode that renders the cc.Sprite */
        setBatchNode(batchNode: cc.ParticleBatchNode, ...args: any[]): any;
        /** return index of system in batch node array */
        getAtlasIndex(...args: any[]): number;
        /** set index of system in batch node array */
        setAtlasIndex(atlasIndex: number, ...args: any[]): any;
        /** Return DrawMode of ParticleSystem   (Canvas Mode only) */
        getDrawMode(...args: any[]): number;
        /** DrawMode of ParticleSystem setter   (Canvas Mode only) */
        setDrawMode(drawMode: number, ...args: any[]): any;
        /** Return ShapeType of ParticleSystem  (Canvas Mode only) */
        getShapeType(...args: any[]): number;
        /** ShapeType of ParticleSystem setter  (Canvas Mode only) */
        setShapeType(shapeType: number, ...args: any[]): any;
        /** Return ParticleSystem is active */
        isActive(...args: any[]): boolean;
        /** Quantity of particles that are being simulated at the moment */
        getParticleCount(...args: any[]): number;
        /** Quantity of particles setter */
        setParticleCount(particleCount: number, ...args: any[]): any;
        /** How many seconds the emitter wil run. -1 means 'forever' */
        getDuration(...args: any[]): number;
        /** set run seconds of the emitter */
        setDuration(duration: number, ...args: any[]): any;
        /** Return sourcePosition of the emitter */
        getSourcePosition(...args: any[]): any;
        /** sourcePosition of the emitter setter */
        setSourcePosition(sourcePosition: any, ...args: any[]): any;
        /** Return Position variance of the emitter */
        getPosVar(...args: any[]): any;
        /** Position variance of the emitter setter */
        setPosVar(posVar: cc.Point, ...args: any[]): any;
        /** Return life of each particle */
        getLife(...args: any[]): number;
        /** life of each particle setter */
        setLife(life: number, ...args: any[]): any;
        /** Return life variance of each particle */
        getLifeVar(...args: any[]): number;
        /** life variance of each particle setter */
        setLifeVar(lifeVar: number, ...args: any[]): any;
        /** Return angle of each particle */
        getAngle(...args: any[]): number;
        /** angle of each particle setter */
        setAngle(angle: number, ...args: any[]): any;
        /** Return angle variance of each particle */
        getAngleVar(...args: any[]): number;
        /** angle variance of each particle setter */
        setAngleVar(angleVar: any, ...args: any[]): any;
        /** Return Gravity of emitter */
        getGravity(...args: any[]): cc.Point;
        /** Gravity of emitter setter */
        setGravity(gravity: cc.Point, ...args: any[]): any;
        /** Return Speed of each particle */
        getSpeed(...args: any[]): number;
        /** Speed of each particle setter */
        setSpeed(speed: number, ...args: any[]): any;
        /** return speed variance of each particle. Only available in 'Gravity' mode. */
        getSpeedVar(...args: any[]): number;
        /** speed variance of each particle setter. Only available in 'Gravity' mode. */
        setSpeedVar(speedVar: number, ...args: any[]): any;
        /** Return tangential acceleration of each particle. Only available in 'Gravity' mode. */
        getTangentialAccel(...args: any[]): number;
        /** Tangential acceleration of each particle setter. Only available in 'Gravity' mode. */
        setTangentialAccel(tangentialAccel: number, ...args: any[]): any;
        /** Return tangential acceleration variance of each particle. Only available in 'Gravity' mode. */
        getTangentialAccelVar(...args: any[]): number;
        /** tangential acceleration variance of each particle setter. Only available in 'Gravity' mode. */
        setTangentialAccelVar(tangentialAccelVar: number, ...args: any[]): any;
        /** Return radial acceleration of each particle. Only available in 'Gravity' mode. */
        getRadialAccel(...args: any[]): number;
        /** radial acceleration of each particle setter. Only available in 'Gravity' mode. */
        setRadialAccel(radialAccel: number, ...args: any[]): any;
        /** Return radial acceleration variance of each particle. Only available in 'Gravity' mode. */
        getRadialAccelVar(...args: any[]): number;
        /** radial acceleration variance of each particle setter. Only available in 'Gravity' mode. */
        setRadialAccelVar(radialAccelVar: number, ...args: any[]): any;
        /** get the rotation of each particle to its direction Only available in 'Gravity' mode. */
        getRotationIsDir(...args: any[]): any;
        /** set the rotation of each particle to its direction Only available in 'Gravity' mode. */
        setRotationIsDir(t: any, ...args: any[]): any;
        /** Return starting radius of the particles. Only available in 'Radius' mode. */
        getStartRadius(...args: any[]): number;
        /** starting radius of the particles setter. Only available in 'Radius' mode. */
        setStartRadius(startRadius: number, ...args: any[]): any;
        /** Return starting radius variance of the particles. Only available in 'Radius' mode. */
        getStartRadiusVar(...args: any[]): number;
        /** starting radius variance of the particles setter. Only available in 'Radius' mode. */
        setStartRadiusVar(startRadiusVar: number, ...args: any[]): any;
        /** Return ending radius of the particles. Only available in 'Radius' mode. */
        getEndRadius(...args: any[]): number;
        /** ending radius of the particles setter. Only available in 'Radius' mode. */
        setEndRadius(endRadius: number, ...args: any[]): any;
        /** Return ending radius variance of the particles. Only available in 'Radius' mode. */
        getEndRadiusVar(...args: any[]): number;
        /** ending radius variance of the particles setter. Only available in 'Radius' mode. */
        setEndRadiusVar(endRadiusVar: any, ...args: any[]): any;
        /** get Number of degress to rotate a particle around the source pos per second. Only available in 'Radius' mode. */
        getRotatePerSecond(...args: any[]): number;
        /** set Number of degress to rotate a particle around the source pos per second. Only available in 'Radius' mode. */
        setRotatePerSecond(degrees: number, ...args: any[]): any;
        /** Return Variance in degrees for rotatePerSecond. Only available in 'Radius' mode. */
        getRotatePerSecondVar(...args: any[]): number;
        /** Variance in degrees for rotatePerSecond setter. Only available in 'Radius' mode. */
        setRotatePerSecondVar(degrees: any, ...args: any[]): any;
        /** get start size in pixels of each particle */
        getStartSize(...args: any[]): number;
        /** set start size in pixels of each particle */
        setStartSize(startSize: number, ...args: any[]): any;
        /** get size variance in pixels of each particle */
        getStartSizeVar(...args: any[]): number;
        /** set size variance in pixels of each particle */
        setStartSizeVar(startSizeVar: number, ...args: any[]): any;
        /** get end size in pixels of each particle */
        getEndSize(...args: any[]): number;
        /** set end size in pixels of each particle */
        setEndSize(endSize: any, ...args: any[]): any;
        /** get end size variance in pixels of each particle */
        getEndSizeVar(...args: any[]): number;
        /** set end size variance in pixels of each particle */
        setEndSizeVar(endSizeVar: number, ...args: any[]): any;
        /** set start color of each particle */
        getStartColor(...args: any[]): cc.Color;
        /** get start color of each particle */
        setStartColor(startColor: cc.Color, ...args: any[]): any;
        /** get start color variance of each particle */
        getStartColorVar(...args: any[]): cc.Color;
        /** set start color variance of each particle */
        setStartColorVar(startColorVar: cc.Color, ...args: any[]): any;
        /** get end color and end color variation of each particle */
        getEndColor(...args: any[]): cc.Color;
        /** set end color and end color variation of each particle */
        setEndColor(endColor: cc.Color, ...args: any[]): any;
        /** get end color variance of each particle */
        getEndColorVar(...args: any[]): cc.Color;
        /** set end color variance of each particle */
        setEndColorVar(endColorVar: cc.Color, ...args: any[]): any;
        /** get initial angle of each particle */
        getStartSpin(...args: any[]): number;
        /** set initial angle of each particle */
        setStartSpin(startSpin: number, ...args: any[]): any;
        /** get initial angle variance of each particle */
        getStartSpinVar(...args: any[]): number;
        /** set initial angle variance of each particle */
        setStartSpinVar(startSpinVar: number, ...args: any[]): any;
        /** get end angle of each particle */
        getEndSpin(...args: any[]): number;
        /** set end angle of each particle */
        setEndSpin(endSpin: number, ...args: any[]): any;
        /** get end angle variance of each particle */
        getEndSpinVar(...args: any[]): number;
        /** set end angle variance of each particle */
        setEndSpinVar(endSpinVar: number, ...args: any[]): any;
        /** get emission rate of the particles */
        getEmissionRate(...args: any[]): number;
        /** set emission rate of the particles */
        setEmissionRate(emissionRate: number, ...args: any[]): any;
        /** get maximum particles of the system */
        getTotalParticles(...args: any[]): number;
        /** set maximum particles of the system */
        setTotalParticles(tp: number, ...args: any[]): any;
        /** get Texture of Particle System */
        getTexture(...args: any[]): cc.Texture2D;
        /** set Texture of Particle System */
        setTexture(texture: cc.Texture2D, ...args: any[]): any;
        /** get BlendFunc of Particle System */
        getBlendFunc(...args: any[]): cc.BlendFunc;
        /** set BlendFunc of Particle System */
        setBlendFunc(src: number, dst?: number, ...args: any[]): any;
        /** does the alpha value modify color getter */
        isOpacityModifyRGB(...args: any[]): boolean;
        /** does the alpha value modify color setter */
        setOpacityModifyRGB(newValue?: any, ...args: any[]): any;
        /** <p>whether or not the particles are using blend additive.<br/> */
        isBlendAdditive(...args: any[]): boolean;
        /** <p>whether or not the particles are using blend additive.<br/> */
        setBlendAdditive(isBlendAdditive: boolean, ...args: any[]): any;
        /** get particles movement type: Free or Grouped */
        getPositionType(...args: any[]): number;
        /** set particles movement type: Free or Grouped */
        setPositionType(positionType: number, ...args: any[]): any;
        /** <p> return whether or not the node will be auto-removed when it has no particles left.<br/> */
        isAutoRemoveOnFinish(...args: any[]): boolean;
        /** <p> set whether or not the node will be auto-removed when it has no particles left.<br/> */
        setAutoRemoveOnFinish(isAutoRemoveOnFinish: boolean, ...args: any[]): any;
        /** return kind of emitter modes */
        getEmitterMode(...args: any[]): number;
        /** <p>Switch between different kind of emitter modes:<br/> */
        setEmitterMode(emitterMode: number, ...args: any[]): any;
        /** initializes a cc.ParticleSystem */
        init(...args: any[]): any;
        /** <p> */
        initWithFile(plistFile: string, ...args: any[]): any;
        /** return bounding box of particle system in world space */
        getBoundingBoxToWorld(...args: any[]): cc.Rect;
        /** initializes a particle system from a NSDictionary and the path from where to load the png */
        initWithDictionary(dictionary: any, dirname?: string, ...args: any[]): boolean;
        /** Initializes a system with a fixed number of particles */
        initWithTotalParticles(numberOfParticles: number, ...args: any[]): boolean;
        /** Unschedules the "update" method. */
        destroyParticleSystem(...args: any[]): any;
        /** Add a particle to the emitter */
        addParticle(...args: any[]): boolean;
        /** Initializes a particle */
        initParticle(particle: cc.Particle, ...args: any[]): any;
        /** stop emitting particles. Running particles will continue to run until they die */
        stopSystem(...args: any[]): any;
        /** Kill all living particles. */
        resetSystem(...args: any[]): any;
        /** whether or not the system is full */
        isFull(...args: any[]): boolean;
        /** should be overridden by subclasses */
        updateQuadWithParticle(particle: cc.Particle, newPosition?: cc.Point, ...args: any[]): any;
        /** should be overridden by subclasses */
        postStep(...args: any[]): any;
        /** update emitter's status */
        update(dt: number, ...args: any[]): any;
        /** update emitter's status (dt = 0) */
        updateWithNoTime(...args: any[]): any;
        /** to copy object with deep copy. */
        clone(...args: any[]): cc.ParticleSystem;
        /** <p> Sets a new CCSpriteFrame as particle.</br> */
        setDisplayFrame(spriteFrame: cc.SpriteFrame, ...args: any[]): any;
        /** Sets a new texture with a rect. The rect is in Points. */
        setTextureWithRect(texture: cc.Texture2D, rect?: cc.Rect, ...args: any[]): any;
        /** listen the event that coming to foreground on Android  (An empty function for native) */
        listenBackToForeground(obj: cc.Class, ...args: any[]): any;
        setScale(scale?: any, scaleY?: any, ...args: any[]): any;
        setRotation(newRotation?: any, ...args: any[]): any;
        setScaleX(newScaleX?: any, ...args: any[]): any;
        setScaleY(newScaleY?: any, ...args: any[]): any;
    }
    namespace Particle {
        /** Mode A: gravity, direction, radial accel, tangential accel */
        class ModeA {
            constructor(dir: cc.Point, radialAccel?: number, tangentialAccel?: number, ...args: any[]);
        }
        interface ModeA {
            dir: any;
            radialAccel: any;
            tangentialAccel: any;
        }
        /** Mode B: radius mode */
        class ModeB {
            constructor(angle: number, degreesPerSecond?: number, radius?: number, deltaRadius?: number, ...args: any[]);
        }
        interface ModeB {
            angle: any;
            degreesPerSecond: any;
            radius: any;
            deltaRadius: any;
        }
        /** Array of Point instances used to optimize particle updates */
        const TemporaryPoints: any[];
    }
    namespace ParticleSystem {
        /** Mode A:Gravity + Tangential Accel + Radial Accel */
        class ModeA {
            constructor(gravity?: cc.Point, speed?: number, speedVar?: number, tangentialAccel?: number, tangentialAccelVar?: number, radialAccel?: number, radialAccelVar?: number, rotationIsDir?: any, ...args: any[]);
        }
        interface ModeA {
            /** Gravity value. Only available in 'Gravity' mode. */
            gravity: any;
            /** speed of each particle. Only available in 'Gravity' mode. */
            speed: any;
            /** speed variance of each particle. Only available in 'Gravity' mode. */
            speedVar: any;
            /** tangential acceleration of each particle. Only available in 'Gravity' mode. */
            tangentialAccel: any;
            /** tangential acceleration variance of each particle. Only available in 'Gravity' mode. */
            tangentialAccelVar: any;
            /** radial acceleration of each particle. Only available in 'Gravity' mode. */
            radialAccel: any;
            /** radial acceleration variance of each particle. Only available in 'Gravity' mode. */
            radialAccelVar: any;
            /** set the rotation of each particle to its direction Only available in 'Gravity' mode. */
            rotationIsDir: any;
        }
        /** Mode B: circular movement (gravity, radial accel and tangential accel don't are not used in this mode) */
        class ModeB {
            constructor(startRadius?: number, startRadiusVar?: number, endRadius?: number, endRadiusVar?: number, rotatePerSecond?: number, rotatePerSecondVar?: number, ...args: any[]);
        }
        interface ModeB {
            /** The starting radius of the particles. Only available in 'Radius' mode. */
            startRadius: any;
            /** The starting radius variance of the particles. Only available in 'Radius' mode. */
            startRadiusVar: any;
            /** The ending radius of the particles. Only available in 'Radius' mode. */
            endRadius: any;
            /** The ending radius variance of the particles. Only available in 'Radius' mode. */
            endRadiusVar: any;
            /** Number of degress to rotate a particle around the source pos per second. Only available in 'Radius' mode. */
            rotatePerSecond: any;
            /** Variance in degrees for rotatePerSecond. Only available in 'Radius' mode. */
            rotatePerSecondVar: any;
        }
        /** <p> return the string found by key in dict. <br/>
         * @deprecated since v3.0 please use new cc.ParticleSysytem(plistFile) instead. */
        function create(plistFile: string | number, ...args: any[]): cc.ParticleSystem;
        /** <p> return the string found by key in dict. <br/>
         * @deprecated since v3.0 please use new cc.ParticleSysytem(plistFile) instead. */
        function createWithTotalParticles(plistFile: string | number, ...args: any[]): cc.ParticleSystem;
        /** Shape Mode of Particle Draw */
        const SHAPE_MODE: number;
        /** Texture Mode of Particle Draw */
        const TEXTURE_MODE: number;
        /** Star Shape for ShapeMode of Particle */
        const STAR_SHAPE: number;
        /** Ball Shape for ShapeMode of Particle */
        const BALL_SHAPE: number;
        /** The Particle emitter lives forever */
        const DURATION_INFINITY: number;
        /** The starting size of the particle is equal to the ending size */
        const START_SIZE_EQUAL_TO_END_SIZE: number;
        /** The starting radius of the particle is equal to the ending radius */
        const START_RADIUS_EQUAL_TO_END_RADIUS: number;
        /** Gravity mode (A mode) */
        const MODE_GRAVITY: number;
        /** Radius mode (B mode) */
        const MODE_RADIUS: number;
        /** Living particles are attached to the world and are unaffected by emitter repositioning. */
        const TYPE_FREE: number;
        /** Living particles are attached to the world but will follow the emitter repositioning.<br/> */
        const TYPE_RELATIVE: number;
        /** Living particles are attached to the emitter and are translated along with it. */
        const TYPE_GROUPED: number;
    }
}
