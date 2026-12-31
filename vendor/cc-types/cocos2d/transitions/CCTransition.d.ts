// Type declarations for src/cocos2d/transitions/CCTransition.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    class TransitionScene {
        constructor(t: number, scene?: cc.Scene, ...args: any[]);
    }
    interface TransitionScene extends cc.Scene {
        /** creates a base transition with duration and incoming scene */
        ctor(...args: any[]): any;
        /** stuff gets drawn here */
        visit(...args: any[]): any;
        /** <p> */
        onEnter(...args: any[]): any;
        /** <p> */
        onExit(...args: any[]): any;
        /** custom cleanup */
        cleanup(...args: any[]): any;
        /** initializes a transition with duration and incoming scene */
        initWithDuration(t: number, scene?: cc.Scene, ...args: any[]): boolean;
        /** called after the transition finishes */
        finish(...args: any[]): any;
        /** set hide the out scene and show in scene */
        hideOutShowIn(...args: any[]): any;
    }
    /** A cc.Transition that supports orientation like.<br/> */
    class TransitionSceneOriented {
        constructor(t: number, scene?: cc.Scene, orientation?: any, ...args: any[]);
    }
    interface TransitionSceneOriented extends cc.TransitionScene {
        /** Constructor of TransitionSceneOriented */
        ctor(...args: any[]): any;
        /** initialize the transition */
        initWithDuration(t?: any, scene?: any, orientation?: any, ...args: any[]): any;
    }
    /** Rotate and zoom out the outgoing scene, and then rotate and zoom in the incoming */
    class TransitionRotoZoom {
        constructor(t: number, scene?: cc.Scene, ...args: any[]);
    }
    interface TransitionRotoZoom extends cc.TransitionScene {
        /** Constructor of TransitionRotoZoom */
        ctor(...args: any[]): any;
        /** Custom On Enter callback */
        onEnter(...args: any[]): any;
    }
    /** Zoom out and jump the outgoing scene, and then jump and zoom in the incoming */
    class TransitionJumpZoom {
        constructor(t: number, scene?: cc.Scene, ...args: any[]);
    }
    interface TransitionJumpZoom extends cc.TransitionScene {
        /** Constructor of TransitionJumpZoom */
        ctor(...args: any[]): any;
        /** Custom on enter */
        onEnter(...args: any[]): any;
    }
    /** Move in from to the left the incoming scene. */
    class TransitionMoveInL {
        constructor(t: number, scene?: cc.Scene, ...args: any[]);
    }
    interface TransitionMoveInL extends cc.TransitionScene {
        /** Constructor of TransitionMoveInL */
        ctor(...args: any[]): any;
        /** Custom on enter */
        onEnter(...args: any[]): any;
        /** initializes the scenes */
        initScenes(...args: any[]): any;
        /** returns the action that will be performed */
        action(...args: any[]): any;
        /** creates an ease action from action */
        easeActionWithAction(action: cc.ActionInterval, ...args: any[]): cc.EaseOut;
    }
    /** Move in from to the right the incoming scene. */
    class TransitionMoveInR {
        constructor(t: number, scene?: cc.Scene, ...args: any[]);
    }
    interface TransitionMoveInR extends cc.TransitionMoveInL {
        /** Constructor of TransitionMoveInR */
        ctor(...args: any[]): any;
        /** Init function */
        initScenes(...args: any[]): any;
    }
    /** Move in from to the top the incoming scene. */
    class TransitionMoveInT {
        constructor(t: number, scene?: cc.Scene, ...args: any[]);
    }
    interface TransitionMoveInT extends cc.TransitionMoveInL {
        /** Constructor of TransitionMoveInT */
        ctor(...args: any[]): any;
        /** init function */
        initScenes(...args: any[]): any;
    }
    /** Move in from to the bottom the incoming scene. */
    class TransitionMoveInB {
        constructor(t: number, scene?: cc.Scene, ...args: any[]);
    }
    interface TransitionMoveInB extends cc.TransitionMoveInL {
        /** Constructor of TransitionMoveInB */
        ctor(...args: any[]): any;
        /** init function */
        initScenes(...args: any[]): any;
    }
    /** a transition that a new scene is slided from left */
    class TransitionSlideInL {
        constructor(t: number, scene?: cc.Scene, ...args: any[]);
    }
    interface TransitionSlideInL extends cc.TransitionScene {
        /** Constructor of TransitionSlideInL */
        ctor(...args: any[]): any;
        /** custom on enter */
        onEnter(...args: any[]): any;
        /** initializes the scenes */
        initScenes(...args: any[]): any;
        /** returns the action that will be performed by the incoming and outgoing scene */
        action(...args: any[]): cc.MoveBy;
        easeActionWithAction(action: cc.ActionInterval, ...args: any[]): any;
    }
    /** Slide in the incoming scene from the right border. */
    class TransitionSlideInR {
        constructor(t: number, scene?: cc.Scene, ...args: any[]);
    }
    interface TransitionSlideInR extends cc.TransitionSlideInL {
        /** Constructor of TransitionSlideInR */
        ctor(...args: any[]): any;
        /** initializes the scenes */
        initScenes(...args: any[]): any;
        /** returns the action that will be performed by the incoming and outgoing scene */
        action(...args: any[]): cc.MoveBy;
    }
    /** Slide in the incoming scene from the bottom border. */
    class TransitionSlideInB {
        constructor(t: number, scene?: cc.Scene, ...args: any[]);
    }
    interface TransitionSlideInB extends cc.TransitionSlideInL {
        /** Constructor of TransitionSlideInB */
        ctor(...args: any[]): any;
        /** initializes the scenes */
        initScenes(...args: any[]): any;
        /** returns the action that will be performed by the incoming and outgoing scene */
        action(...args: any[]): cc.MoveBy;
    }
    /** Slide in the incoming scene from the top border. */
    class TransitionSlideInT {
        constructor(...args: any[]);
    }
    interface TransitionSlideInT {
        /** Constructor of TransitionSlideInT */
        ctor(...args: any[]): any;
        /** initializes the scenes */
        initScenes(...args: any[]): any;
        /** returns the action that will be performed by the incoming and outgoing scene */
        action(...args: any[]): cc.MoveBy;
    }
    /** Shrink the outgoing scene while grow the incoming scene */
    class TransitionShrinkGrow {
        constructor(t: number, scene?: cc.Scene, ...args: any[]);
    }
    interface TransitionShrinkGrow extends cc.TransitionScene {
        /** Constructor of TransitionShrinkGrow */
        ctor(...args: any[]): any;
        /** Custom on enter */
        onEnter(...args: any[]): any;
        easeActionWithAction(action: any, ...args: any[]): cc.EaseOut;
    }
    /** Fade out the outgoing scene and then fade in the incoming scene. */
    class TransitionFade {
        constructor(t: number, scene?: cc.Scene, o?: any, ...args: any[]);
    }
    interface TransitionFade extends cc.TransitionScene {
        /** Constructor of TransitionFade */
        ctor(...args: any[]): any;
        /** custom on enter */
        onEnter(...args: any[]): any;
        /** custom on exit */
        onExit(...args: any[]): any;
        /** initializes the transition with a duration and with an RGB color */
        initWithDuration(t?: any, scene?: any, color?: any, ...args: any[]): any;
    }
    /** Cross fades two scenes using the cc.RenderTexture object. */
    class TransitionCrossFade {
        constructor(t: number, scene?: cc.Scene, ...args: any[]);
    }
    interface TransitionCrossFade extends cc.TransitionScene {
        /** Constructor of TransitionCrossFade */
        ctor(...args: any[]): any;
        /** custom on enter */
        onEnter(...args: any[]): any;
        /** custom on exit */
        onExit(...args: any[]): any;
    }
    /** Turn off the tiles of the outgoing scene in random order */
    class TransitionTurnOffTiles {
        constructor(t: number, scene?: cc.Scene, ...args: any[]);
    }
    interface TransitionTurnOffTiles extends cc.TransitionScene {
        /** Constructor of TransitionCrossFade */
        ctor(...args: any[]): any;
        /** custom on enter */
        onEnter(...args: any[]): any;
        easeActionWithAction(action: cc.ActionInterval, ...args: any[]): cc.ActionInterval;
        visit(...args: any[]): any;
    }
    /** The odd columns goes upwards while the even columns goes downwards. */
    class TransitionSplitCols {
        constructor(t: number, scene?: cc.Scene, ...args: any[]);
    }
    interface TransitionSplitCols extends cc.TransitionScene {
        /** Constructor of TransitionSplitCols */
        ctor(...args: any[]): any;
        /** custom on enter */
        onEnter(...args: any[]): any;
        easeActionWithAction(action: cc.ActionInterval, ...args: any[]): cc.EaseInOut;
        action(...args: any[]): any;
        onExit(...args: any[]): any;
        visit(...args: any[]): any;
    }
    /** The odd rows goes to the left while the even rows goes to the right. */
    class TransitionSplitRows {
        constructor(t: number, scene?: cc.Scene, ...args: any[]);
    }
    interface TransitionSplitRows extends cc.TransitionSplitCols {
        /** Constructor of TransitionSplitRows */
        ctor(...args: any[]): any;
        action(...args: any[]): any;
    }
    /** Fade the tiles of the outgoing scene from the left-bottom corner the to top-right corner. */
    class TransitionFadeTR {
        constructor(t: number, scene?: cc.Scene, ...args: any[]);
    }
    interface TransitionFadeTR extends cc.TransitionScene {
        /** Constructor of TransitionFadeTR */
        ctor(...args: any[]): any;
        /** Custom on enter */
        onEnter(...args: any[]): any;
        easeActionWithAction(action: cc.ActionInterval, ...args: any[]): cc.ActionInterval;
        actionWithSize(size: cc.Size, ...args: any[]): any;
        visit(...args: any[]): any;
    }
    /** Fade the tiles of the outgoing scene from the top-right corner to the bottom-left corner. */
    class TransitionFadeBL {
        constructor(t: number, scene?: cc.Scene, ...args: any[]);
    }
    interface TransitionFadeBL extends cc.TransitionFadeTR {
        /** Constructor of TransitionFadeBL */
        ctor(...args: any[]): any;
        actionWithSize(size: cc.Size, ...args: any[]): any;
    }
    /** Fade the tiles of the outgoing scene from the top-right corner to the bottom-left corner. */
    class TransitionFadeUp {
        constructor(t: number, scene?: cc.Scene, ...args: any[]);
    }
    interface TransitionFadeUp extends cc.TransitionFadeTR {
        /** Constructor of TransitionFadeUp */
        ctor(...args: any[]): any;
        actionWithSize(size?: any, ...args: any[]): any;
    }
    /** Fade the tiles of the outgoing scene from the top to the bottom. */
    class TransitionFadeDown {
        constructor(t: number, scene?: cc.Scene, ...args: any[]);
    }
    interface TransitionFadeDown extends cc.TransitionFadeTR {
        /** Constructor of TransitionFadeDown */
        ctor(...args: any[]): any;
        actionWithSize(size: cc.Size, ...args: any[]): any;
    }
    /** A tag constant for identifying fade scenes */
    const SCENE_FADE: number;
    /** horizontal orientation Type where the Left is nearer */
    const TRANSITION_ORIENTATION_LEFT_OVER: number;
    /** horizontal orientation type where the Right is nearer */
    const TRANSITION_ORIENTATION_RIGHT_OVER: number;
    /** vertical orientation type where the Up is nearer */
    const TRANSITION_ORIENTATION_UP_OVER: number;
    /** vertical orientation type where the Bottom is nearer */
    const TRANSITION_ORIENTATION_DOWN_OVER: number;
    /** The adjust factor is needed to prevent issue #442<br/> */
    const ADJUST_FACTOR: number;
    namespace TransitionScene {
        /** creates a base transition with duration and incoming scene
         * @deprecated since v3.0, please use new cc.TransitionScene(t,scene) instead */
        function create(t: number, scene?: cc.Scene, ...args: any[]): any;
    }
    namespace TransitionSceneOriented {
        /** creates a base transition with duration and incoming scene
         * @deprecated since v3.0 ,please use new cc.TransitionSceneOriented(t, scene, orientation) instead. */
        function create(t: number, scene?: cc.Scene, orientation?: any, ...args: any[]): cc.TransitionSceneOriented;
    }
    namespace TransitionRotoZoom {
        /** Creates a Transition rotation and zoom
         * @deprecated since v3.0,please use new cc.TransitionRotoZoom(t, scene) instead */
        function create(t: number, scene?: cc.Scene, ...args: any[]): cc.TransitionRotoZoom;
    }
    namespace TransitionJumpZoom {
        /** creates a scene transition that zooms then jump across the screen, the same for the incoming scene
         * @deprecated since v3.0,please use new cc.TransitionJumpZoom(t, scene); */
        function create(t: number, scene?: cc.Scene, ...args: any[]): cc.TransitionJumpZoom;
    }
    namespace TransitionMoveInL {
        /** creates an action that  Move in from to the left the incoming scene.
         * @deprecated since v3.0,please use new cc.TransitionMoveInL(t, scene) instead */
        function create(t: number, scene?: cc.Scene, ...args: any[]): cc.TransitionMoveInL;
    }
    namespace TransitionMoveInR {
        /** create a scene transition that Move in from to the right the incoming scene.
         * @deprecated since v3.0,please use new cc.TransitionMoveInR(t, scene) instead */
        function create(t: number, scene?: cc.Scene, ...args: any[]): cc.TransitionMoveInR;
    }
    namespace TransitionMoveInT {
        /** Move in from to the top the incoming scene.
         * @deprecated since v3.0,please use new cc.TransitionMoveInT(t, scene) instead */
        function create(t: number, scene?: cc.Scene, ...args: any[]): cc.TransitionMoveInT;
    }
    namespace TransitionMoveInB {
        /** create a scene transition that Move in from to the bottom the incoming scene.
         * @deprecated since v3.0,please use new cc.TransitionMoveInB(t, scene) instead */
        function create(t: number, scene?: cc.Scene, ...args: any[]): cc.TransitionMoveInB;
    }
    namespace TransitionSlideInL {
        /** create a transition that a new scene is slided from left
         * @deprecated since v3.0,please use new cc.TransitionSlideInL(t, scene) instead */
        function create(t: number, scene?: cc.Scene, ...args: any[]): cc.TransitionSlideInL;
    }
    namespace TransitionSlideInR {
        /** create Slide in the incoming scene from the right border.
         * @deprecated since v3.0,please use new cc.TransitionSlideInR(t, scene) instead */
        function create(t: number, scene?: cc.Scene, ...args: any[]): cc.TransitionSlideInR;
    }
    namespace TransitionSlideInB {
        /** create a Slide in the incoming scene from the bottom border.
         * @deprecated since v3.0,please use new cc.TransitionSlideInB(t, scene) instead. */
        function create(t: number, scene?: cc.Scene, ...args: any[]): cc.TransitionSlideInB;
    }
    namespace TransitionSlideInT {
        /** create a Slide in the incoming scene from the top border.
         * @deprecated since v3.0,please use new cc.TransitionSlideInT(t, scene) instead. */
        function create(t: number, scene?: cc.Scene, ...args: any[]): cc.TransitionSlideInT;
    }
    namespace TransitionShrinkGrow {
        /** Shrink the outgoing scene while grow the incoming scene
         * @deprecated since v3.0,please use new cc.TransitionShrinkGrow(t, scene) instead. */
        function create(t: number, scene?: cc.Scene, ...args: any[]): cc.TransitionShrinkGrow;
    }
    namespace TransitionFade {
        /** Fade out the outgoing scene and then fade in the incoming scene.
         * @deprecated since v3.0,please use new cc.TransitionFade(time,scene,color) instead. */
        function create(t: number, scene?: cc.Scene, color?: cc.Color, ...args: any[]): cc.TransitionFade;
    }
    namespace TransitionCrossFade {
        /** Cross fades two scenes using the cc.RenderTexture object.
         * @deprecated since v3.0,please use new cc.TransitionCrossFade(t, scene) instead. */
        function create(t: number, scene?: cc.Scene, ...args: any[]): cc.TransitionCrossFade;
    }
    namespace TransitionTurnOffTiles {
        /** Turn off the tiles of the outgoing scene in random order
         * @deprecated since v3.0,please use new cc.TransitionTurnOffTiles(t, scene) instead. */
        function create(t: number, scene?: cc.Scene, ...args: any[]): cc.TransitionTurnOffTiles;
    }
    namespace TransitionSplitCols {
        /** The odd columns goes upwards while the even columns goes downwards.
         * @deprecated since v3.0,please use new cc.TransitionSplitCols(t, scene) instead. */
        function create(t: number, scene?: cc.Scene, ...args: any[]): cc.TransitionSplitCols;
    }
    namespace TransitionSplitRows {
        /** The odd rows goes to the left while the even rows goes to the right.
         * @deprecated since v3.0,please use new cc.TransitionSplitRows(t, scene) instead. */
        function create(t: number, scene?: cc.Scene, ...args: any[]): cc.TransitionSplitRows;
    }
    namespace TransitionFadeTR {
        /** Fade the tiles of the outgoing scene from the left-bottom corner the to top-right corner.
         * @deprecated since v3.0 please use new cc.TransitionFadeTR(t, scene) instead. */
        function create(t: number, scene?: cc.Scene, ...args: any[]): cc.TransitionFadeTR;
    }
    namespace TransitionFadeBL {
        /** Fade the tiles of the outgoing scene from the top-right corner to the bottom-left corner.
         * @deprecated since v3.0,please use new cc.TransitionFadeBL(t, scene); */
        function create(t: number, scene?: cc.Scene, ...args: any[]): cc.TransitionFadeBL;
    }
    namespace TransitionFadeUp {
        /** Fade the tiles of the outgoing scene from the top-right corner to the bottom-left corner.
         * @deprecated since v3.0,please use new cc.TransitionFadeUp(t, scene) instead. */
        function create(t: number, scene?: cc.Scene, ...args: any[]): cc.TransitionFadeUp;
    }
    namespace TransitionFadeDown {
        /** Fade the tiles of the outgoing scene from the top to the bottom.
         * @deprecated since v3.0,please use new cc.TransitionFadeDown(t, scene) instead. */
        function create(t: number, scene?: cc.Scene, ...args: any[]): cc.TransitionFadeDown;
    }
}
