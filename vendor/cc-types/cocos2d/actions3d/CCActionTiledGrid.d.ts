// Type declarations for src/cocos2d/actions3d/CCActionTiledGrid.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** cc.ShakyTiles3D action. <br /> */
    class ShakyTiles3D {
        constructor(duration: number, gridSize?: cc.Size, range?: number, shakeZ?: boolean, ...args: any[]);
    }
    interface ShakyTiles3D extends cc.TiledGrid3DAction {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. <br /> */
        ctor(...args: any[]): any;
        /** Initializes the action with a range, whether or not to shake Z vertices, a grid size, and duration. */
        initWithDuration(duration?: any, gridSize?: any, range?: any, shakeZ?: any, ...args: any[]): any;
        /** Called once per frame. Time is the number of seconds of a frame interval.  <br /> */
        update(dt: number, ...args: any[]): any;
    }
    /** cc.ShatteredTiles3D action. <br /> */
    class ShatteredTiles3D {
        constructor(duration: number, gridSize?: cc.Size, range?: number, shatterZ?: boolean, ...args: any[]);
    }
    interface ShatteredTiles3D extends cc.TiledGrid3DAction {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. <br /> */
        ctor(...args: any[]): any;
        /** Initializes the action with a range, whether or not to shatter Z vertices, a grid size and duration. <br /> */
        initWithDuration(duration?: any, gridSize?: any, range?: any, shatterZ?: any, ...args: any[]): any;
        /** Called once per frame. Time is the number of seconds of a frame interval. <br /> */
        update(dt: number, ...args: any[]): any;
    }
    /** A Tile composed of position, startPosition and delta. */
    class Tile {
        constructor(position?: cc.Point, startPosition?: cc.Point, delta?: cc.Size, ...args: any[]);
    }
    interface Tile {
        position: any;
        startPosition: any;
        delta: any;
    }
    /** cc.ShuffleTiles action, Shuffle the tiles in random order. <br /> */
    class ShuffleTiles {
        constructor(duration: number, gridSize?: cc.Size, seed?: number, ...args: any[]);
    }
    interface ShuffleTiles extends cc.TiledGrid3DAction {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. <br /> */
        ctor(...args: any[]): any;
        /** Initializes the action with a random seed, the grid size and the duration. */
        initWithDuration(duration?: any, gridSize?: any, seed?: any, ...args: any[]): any;
        /** Shuffle */
        shuffle(array: any[], len?: number, ...args: any[]): any;
        /** Get Delta */
        getDelta(pos: cc.Size, ...args: any[]): any;
        /** Place Tile */
        placeTile(pos: cc.Point, tile?: cc.Tile, ...args: any[]): any;
        /** Start with target */
        startWithTarget(target: cc.Node, ...args: any[]): any;
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
    }
    /** cc.FadeOutTRTiles action. Fades out the tiles in a Top-Right direction. <br /> */
    class FadeOutTRTiles {
        constructor(...args: any[]);
    }
    interface FadeOutTRTiles extends cc.TiledGrid3DAction {
        /** Test function */
        testFunc(pos: cc.Point, time?: number, ...args: any[]): any;
        /** Turn on Tile */
        turnOnTile(pos: cc.Point, ...args: any[]): any;
        /** Turn Off Tile */
        turnOffTile(pos: cc.Point, ...args: any[]): any;
        /** Transform tile */
        transformTile(pos: cc.Point, distance?: number, ...args: any[]): any;
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
    }
    /** cc.FadeOutBLTiles action. Fades out the tiles in a Bottom-Left direction. <br /> */
    class FadeOutBLTiles {
        constructor(...args: any[]);
    }
    interface FadeOutBLTiles extends cc.FadeOutTRTiles {
        /** Test function */
        testFunc(pos: cc.Point, time?: number, ...args: any[]): any;
    }
    /** cc.FadeOutUpTiles action. Fades out the tiles in upwards direction. <br /> */
    class FadeOutUpTiles {
        constructor(...args: any[]);
    }
    interface FadeOutUpTiles extends cc.FadeOutTRTiles {
        /** Test function */
        testFunc(pos: cc.Point, time?: number, ...args: any[]): any;
        transformTile(pos?: any, distance?: any, ...args: any[]): any;
    }
    /** cc.FadeOutDownTiles action. Fades out the tiles in downwards direction. <br /> */
    class FadeOutDownTiles {
        constructor(...args: any[]);
    }
    interface FadeOutDownTiles extends cc.FadeOutUpTiles {
        /** Test function */
        testFunc(pos: cc.Point, time?: number, ...args: any[]): any;
    }
    /** cc.TurnOffTiles action.<br/> */
    class TurnOffTiles {
        constructor(duration: number, gridSize?: cc.Size, seed?: any, ...args: any[]);
    }
    interface TurnOffTiles extends cc.TiledGrid3DAction {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. <br /> */
        ctor(...args: any[]): any;
        /** Initializes the action with a random seed, the grid size and the duration. */
        initWithDuration(duration?: any, gridSize?: any, seed?: any, ...args: any[]): any;
        /** Shuffle */
        shuffle(array: any[], len?: number, ...args: any[]): any;
        /** Turn on tile. */
        turnOnTile(pos: cc.Point, ...args: any[]): any;
        /** Turn off title. */
        turnOffTile(pos: cc.Point, ...args: any[]): any;
        /** called before the action start. It will also set the target. */
        startWithTarget(target: cc.Node, ...args: any[]): any;
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
    }
    /** cc.WavesTiles3D action. <br /> */
    class WavesTiles3D {
        constructor(duration: number, gridSize?: cc.Size, waves?: number, amplitude?: number, ...args: any[]);
    }
    interface WavesTiles3D extends cc.TiledGrid3DAction {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. <br /> */
        ctor(...args: any[]): any;
        /** get amplitude of waves */
        getAmplitude(...args: any[]): number;
        /** set amplitude of waves */
        setAmplitude(amplitude: number, ...args: any[]): any;
        /** get amplitude rate of waves */
        getAmplitudeRate(...args: any[]): number;
        /** set amplitude rate of waves */
        setAmplitudeRate(amplitudeRate: number, ...args: any[]): any;
        /** initializes the action with a number of waves, the waves amplitude, the grid size and the duration */
        initWithDuration(duration?: any, gridSize?: any, waves?: any, amplitude?: any, ...args: any[]): any;
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
    }
    /** cc.JumpTiles3D action.  A sin function is executed to move the tiles across the Z axis. <br /> */
    class JumpTiles3D {
        constructor(duration: number, gridSize?: cc.Size, numberOfJumps?: number, amplitude?: number, ...args: any[]);
    }
    interface JumpTiles3D extends cc.TiledGrid3DAction {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. <br /> */
        ctor(...args: any[]): any;
        /** get amplitude of the sin */
        getAmplitude(...args: any[]): number;
        /** set amplitude of the sin */
        setAmplitude(amplitude: number, ...args: any[]): any;
        /** get amplitude rate */
        getAmplitudeRate(...args: any[]): number;
        /** set amplitude rate */
        setAmplitudeRate(amplitudeRate?: any, ...args: any[]): any;
        /** initializes the action with the number of jumps, the sin amplitude, the grid size and the duration */
        initWithDuration(duration?: any, gridSize?: any, numberOfJumps?: any, amplitude?: any, ...args: any[]): any;
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
    }
    /** cc.SplitRows action. <br /> */
    class SplitRows {
        constructor(duration: number, rows?: number, ...args: any[]);
    }
    interface SplitRows extends cc.TiledGrid3DAction {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. <br /> */
        ctor(...args: any[]): any;
        /** initializes the action with the number of rows to split and the duration */
        initWithDuration(duration?: any, rows?: any, ...args: any[]): any;
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** called before the action start. It will also set the target. */
        startWithTarget(target: cc.Node, ...args: any[]): any;
    }
    /** cc.SplitCols action. <br /> */
    class SplitCols {
        constructor(duration: number, cols?: number, ...args: any[]);
    }
    interface SplitCols extends cc.TiledGrid3DAction {
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. <br /> */
        ctor(...args: any[]): any;
        /** initializes the action with the number of columns to split and the duration */
        initWithDuration(duration?: any, cols?: any, ...args: any[]): any;
        /** Called once per frame. Time is the number of seconds of a frame interval. */
        update(dt: number, ...args: any[]): any;
        /** called before the action start. It will also set the target. */
        startWithTarget(target: cc.Node, ...args: any[]): any;
    }
    /** Creates the action with a range, whether or not to shake Z vertices, a grid size, and duration. <br /> */
    function shakyTiles3D(duration: number, gridSize?: cc.Size, range?: number, shakeZ?: boolean, ...args: any[]): cc.ShakyTiles3D;
    /** Creates the action with a range, whether of not to shatter Z vertices, a grid size and duration. <br /> */
    function shatteredTiles3D(duration: number, gridSize?: cc.Size, range?: number, shatterZ?: boolean, ...args: any[]): cc.ShatteredTiles3D;
    /** Creates the action with a random seed, the grid size and the duration. <br /> */
    function shuffleTiles(duration: number, gridSize?: cc.Size, seed?: number, ...args: any[]): cc.ShuffleTiles;
    /** Creates the action with the grid size and the duration. <br /> */
    function fadeOutTRTiles(...args: any[]): cc.FadeOutTRTiles;
    /** Creates the action with the grid size and the duration. <br /> */
    function fadeOutBLTiles(...args: any[]): cc.FadeOutBLTiles;
    /** Creates the action with the grid size and the duration. <br /> */
    function fadeOutUpTiles(duration: number, gridSize?: cc.Size, ...args: any[]): cc.FadeOutUpTiles;
    /** Creates the action with the grid size and the duration. <br /> */
    function fadeOutDownTiles(duration: number, gridSize?: cc.Size, ...args: any[]): cc.FadeOutDownTiles;
    /** Creates the action with a random seed, the grid size and the duration. <br /> */
    function turnOffTiles(duration: number, gridSize?: cc.Size, seed?: any, ...args: any[]): cc.TurnOffTiles;
    /** creates the action with a number of waves, the waves amplitude, the grid size and the duration. <br /> */
    function wavesTiles3D(duration: number, gridSize?: cc.Size, waves?: number, amplitude?: number, ...args: any[]): cc.WavesTiles3D;
    /** creates the action with the number of jumps, the sin amplitude, the grid size and the duration. <br /> */
    function jumpTiles3D(duration: number, gridSize?: cc.Size, numberOfJumps?: number, amplitude?: number, ...args: any[]): cc.JumpTiles3D;
    /** creates the action with the number of rows to split and the duration. <br /> */
    function splitRows(duration: number, rows?: number, ...args: any[]): cc.SplitRows;
    /** creates the action with the number of columns to split and the duration.  <br /> */
    function splitCols(duration: number, cols?: number, ...args: any[]): cc.SplitCols;
    namespace ShakyTiles3D {
        /** Please use cc.shakyTiles3D instead. <br />
         * @deprecated since v3.0 <br /> Please use cc.shakyTiles3D instead. */
        const create: any;
    }
    namespace ShatteredTiles3D {
        /** Please use cc.shatteredTiles3D instead. <br />
         * @deprecated since v3.0 <br /> Please use cc.shatteredTiles3D instead. */
        const create: any;
    }
    namespace ShuffleTiles {
        /** Please use cc.shuffleTiles instead. <br />
         * @deprecated since v3.0 <br /> Please use cc.shuffleTiles instead. */
        const create: any;
    }
    namespace FadeOutTRTiles {
        /** Please use cc.fadeOutTRTiles instead. <br />
         * @deprecated since v3.0 <br /> Please use cc.fadeOutTRTiles instead. */
        const create: any;
    }
    namespace FadeOutBLTiles {
        /** Please use cc.fadeOutBLTiles instead. <br />
         * @deprecated since v3.0 <br /> Please use cc.fadeOutBLTiles instead. */
        const create: any;
    }
    namespace FadeOutUpTiles {
        /** Please use cc.fadeOutUpTiles instead. <br />
         * @deprecated since v3.0 <br /> Please use cc.fadeOutUpTiles instead. */
        const create: any;
    }
    namespace FadeOutDownTiles {
        /** Please use cc.fadeOutDownTiles instead. <br />
         * @deprecated since v3.0 <br /> Please use cc.fadeOutDownTiles instead. */
        const create: any;
    }
    namespace TurnOffTiles {
        /** Please use cc.turnOffTiles instead. <br />
         * @deprecated since v3.0 <br /> Please use cc.turnOffTiles instead. */
        const create: any;
    }
    namespace WavesTiles3D {
        /** Please use cc.wavesTiles3D instead
         * @deprecated since v3.0 <br /> Please use cc.wavesTiles3D instead. */
        const create: any;
    }
    namespace JumpTiles3D {
        /** Please use cc.jumpTiles3D instead
         * @deprecated since v3.0 <br /> Please use cc.jumpTiles3D instead. */
        const create: any;
    }
    namespace SplitRows {
        /** Please use cc.splitRows instead
         * @deprecated since v3.0 <br /> Please use cc.splitRows instead. */
        const create: any;
    }
    namespace SplitCols {
        /** Please use cc.splitCols instead.
         * @deprecated since v3.0 <br /> Please use cc.splitCols instead. */
        const create: any;
    }
}
