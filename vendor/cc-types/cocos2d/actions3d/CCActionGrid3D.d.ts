// Type declarations for src/cocos2d/actions3d/CCActionGrid3D.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** cc.Waves3D action. <br /> */
    class Waves3D {
        constructor(duration: number, gridSize?: cc.Size, waves?: number, amplitude?: number, ...args: any[]);
    }
    interface Waves3D extends cc.Grid3DAction {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. <br /> */
        ctor(...args: any[]): any;
        /** get Amplitude */
        getAmplitude(...args: any[]): number;
        /** set Amplitude */
        setAmplitude(amplitude: number, ...args: any[]): any;
        /** get Amplitude Rate */
        getAmplitudeRate(...args: any[]): number;
        /** set Amplitude Rate */
        setAmplitudeRate(amplitudeRate: number, ...args: any[]): any;
        /** initializes an action with duration, grid size, waves and amplitude */
        initWithDuration(duration?: any, gridSize?: any, waves?: any, amplitude?: any, ...args: any[]): any;
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
    }
    /** cc.FlipX3D action. <br /> */
    class FlipX3D {
        constructor(duration: number, ...args: any[]);
    }
    interface FlipX3D extends cc.Grid3DAction {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. <br /> */
        ctor(...args: any[]): any;
        /** initializes the action with duration */
        initWithDuration(duration?: any, ...args: any[]): any;
        /** initializes the action with gridSize and duration */
        initWithSize(gridSize: cc.Size, duration?: number, ...args: any[]): boolean;
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
    }
    /** cc.FlipY3D action. <br /> */
    class FlipY3D {
        constructor(duration: number, ...args: any[]);
    }
    interface FlipY3D extends cc.FlipX3D {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. <br /> */
        ctor(...args: any[]): any;
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
    }
    /** cc.Lens3D action. <br /> */
    class Lens3D {
        constructor(duration: number, gridSize?: cc.Size, position?: cc.Point, radius?: number, ...args: any[]);
    }
    interface Lens3D extends cc.Grid3DAction {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. <br /> */
        ctor(...args: any[]): any;
        /** Get lens center position */
        getLensEffect(...args: any[]): number;
        /** Set lens center position */
        setLensEffect(lensEffect: number, ...args: any[]): any;
        /** Set whether lens is concave */
        setConcave(concave: boolean, ...args: any[]): any;
        /** get Position */
        getPosition(...args: any[]): cc.Point;
        /** set Position */
        setPosition(position: cc.Point, ...args: any[]): any;
        /** initializes the action with center position, radius, a grid size and duration */
        initWithDuration(duration?: any, gridSize?: any, position?: any, radius?: any, ...args: any[]): any;
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
    }
    /** cc.Ripple3D action. <br /> */
    class Ripple3D {
        constructor(duration: number, gridSize?: cc.Size, position?: cc.Point, radius?: number, waves?: number, amplitude?: number, ...args: any[]);
    }
    interface Ripple3D extends cc.Grid3DAction {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. <br /> */
        ctor(...args: any[]): any;
        /** get center position */
        getPosition(...args: any[]): cc.Point;
        /** set center position */
        setPosition(position: cc.Point, ...args: any[]): any;
        /** get Amplitude */
        getAmplitude(...args: any[]): number;
        /** set Amplitude */
        setAmplitude(amplitude: number, ...args: any[]): any;
        /** get Amplitude rate */
        getAmplitudeRate(...args: any[]): any;
        /** get amplitude rate */
        setAmplitudeRate(amplitudeRate: number, ...args: any[]): any;
        /** initializes the action with radius, number of waves, amplitude, a grid size and duration */
        initWithDuration(duration?: any, gridSize?: any, position?: any, radius?: any, waves?: any, amplitude?: any, ...args: any[]): any;
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
    }
    /** cc.Shaky3D action. <br /> */
    class Shaky3D {
        constructor(duration: number, gridSize?: cc.Size, range?: number, shakeZ?: boolean, ...args: any[]);
    }
    interface Shaky3D extends cc.Grid3DAction {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. <br /> */
        ctor(...args: any[]): any;
        /** initializes the action with a range, shake Z vertices, a grid and duration */
        initWithDuration(duration?: any, gridSize?: any, range?: any, shakeZ?: any, ...args: any[]): any;
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
    }
    /** cc.Liquid action. <br /> */
    class Liquid {
        constructor(duration: number, gridSize?: cc.Size, waves?: number, amplitude?: number, ...args: any[]);
    }
    interface Liquid extends cc.Grid3DAction {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. <br /> */
        ctor(...args: any[]): any;
        /** get amplitude */
        getAmplitude(...args: any[]): number;
        /** set amplitude */
        setAmplitude(amplitude: number, ...args: any[]): any;
        /** get amplitude rate */
        getAmplitudeRate(...args: any[]): number;
        /** set amplitude rate */
        setAmplitudeRate(amplitudeRate: number, ...args: any[]): any;
        /** initializes the action with amplitude, a grid and duration */
        initWithDuration(duration?: any, gridSize?: any, waves?: any, amplitude?: any, ...args: any[]): any;
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
    }
    /** cc.Waves action. <br /> */
    class Waves {
        constructor(duration: number, gridSize?: cc.Size, waves?: number, amplitude?: number, horizontal?: boolean, vertical?: boolean, ...args: any[]);
    }
    interface Waves extends cc.Grid3DAction {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. <br /> */
        ctor(...args: any[]): any;
        /** get amplitude */
        getAmplitude(...args: any[]): number;
        /** set amplitude */
        setAmplitude(amplitude: number, ...args: any[]): any;
        /** get amplitude rate */
        getAmplitudeRate(...args: any[]): number;
        /** set amplitude rate */
        setAmplitudeRate(amplitudeRate: number, ...args: any[]): any;
        /** initializes the action with amplitude, horizontal sin, vertical sin, a grid and duration */
        initWithDuration(duration?: any, gridSize?: any, waves?: any, amplitude?: any, horizontal?: any, vertical?: any, ...args: any[]): any;
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
    }
    /** cc.Twirl action. <br /> */
    class Twirl {
        constructor(duration: number, gridSize?: cc.Size, position?: cc.Point, twirls?: number, amplitude?: number, ...args: any[]);
    }
    interface Twirl extends cc.Grid3DAction {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. <br /> */
        ctor(...args: any[]): any;
        /** get twirl center */
        getPosition(...args: any[]): cc.Point;
        /** set twirl center */
        setPosition(position: cc.Point, ...args: any[]): any;
        /** get amplitude */
        getAmplitude(...args: any[]): number;
        /** set amplitude */
        setAmplitude(amplitude: number, ...args: any[]): any;
        /** get amplitude rate */
        getAmplitudeRate(...args: any[]): number;
        /** set amplitude rate */
        setAmplitudeRate(amplitudeRate: number, ...args: any[]): any;
        /** initializes the action with center position, number of twirls, amplitude, a grid size and duration */
        initWithDuration(duration?: any, gridSize?: any, position?: any, twirls?: any, amplitude?: any, ...args: any[]): any;
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
    }
    /** Create a wave 3d action with duration, grid size, waves and amplitude. */
    function waves3D(duration: number, gridSize?: cc.Size, waves?: number, amplitude?: number, ...args: any[]): any;
    /** Create a Flip X 3D action with duration. <br /> */
    function flipX3D(duration: number, ...args: any[]): cc.FlipX3D;
    /** Create a flip Y 3d action with duration. <br /> */
    function flipY3D(duration: number, ...args: any[]): cc.FlipY3D;
    /** creates a lens 3d action with center position, radius */
    function lens3D(duration: number, gridSize?: cc.Size, position?: cc.Point, radius?: number, ...args: any[]): cc.Lens3D;
    /** creates a ripple 3d action with radius, number of waves, amplitude */
    function ripple3D(duration: number, gridSize?: cc.Size, position?: cc.Point, radius?: number, waves?: number, amplitude?: number, ...args: any[]): cc.Ripple3D;
    /** creates the action with a range, shake Z vertices, a grid and duration */
    function shaky3D(duration: number, gridSize?: cc.Size, range?: number, shakeZ?: boolean, ...args: any[]): cc.Shaky3D;
    /** creates the action with amplitude, a grid and duration */
    function liquid(duration: number, gridSize?: cc.Size, waves?: number, amplitude?: number, ...args: any[]): cc.Liquid;
    /** initializes the action with amplitude, horizontal sin, vertical sin, a grid and duration */
    function waves(duration: number, gridSize?: cc.Size, waves?: number, amplitude?: number, horizontal?: boolean, vertical?: boolean, ...args: any[]): cc.Waves;
    /** creates the action with center position, number of twirls, amplitude, a grid size and duration */
    function twirl(duration: number, gridSize?: cc.Size, position?: cc.Point, twirls?: number, amplitude?: number, ...args: any[]): cc.Twirl;
    namespace Waves3D {
        /** Please use cc.waves3D instead. <br />
         * @deprecated since v3.0 <br /> Please use cc.waves3D instead. */
        const create: any;
    }
    namespace FlipX3D {
        /** Please use cc.flipX3D instead. <br />
         * @deprecated since v3.0 <br /> Please use cc.flipX3D instead. */
        const create: any;
    }
    namespace FlipY3D {
        /** Please use cc.flipY3D instead. <br />
         * @deprecated since v3.0 <br /> Please use cc.flipY3D instead. */
        const create: any;
    }
    namespace Lens3D {
        /** Please use cc.lens3D instead
         * @deprecated since v3.0 <br /> Please use cc.lens3D instead. */
        const create: any;
    }
    namespace Ripple3D {
        /** Please use cc.ripple3D instead
         * @deprecated since v3.0 <br /> Please use cc.ripple3D instead. */
        const create: any;
    }
    namespace Shaky3D {
        /** Please use cc.shaky3D instead
         * @deprecated since v3.0 <br /> Please use cc.shaky3D instead. */
        const create: any;
    }
    namespace Liquid {
        /** Please use cc.liquid instead
         * @deprecated since v3.0 <br /> Please use cc.liquid instead. */
        const create: any;
    }
    namespace Waves {
        /** Please use cc.waves instead
         * @deprecated since v3.0 <br /> Please use cc.waves instead. */
        const create: any;
    }
    namespace Twirl {
        /** Please use cc.twirl instead
         * @deprecated since v3.0 <br /> Please use cc.twirl instead. */
        const create: any;
    }
}
