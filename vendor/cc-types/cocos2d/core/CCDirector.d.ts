// Type declarations for src/cocos2d/core/CCDirector.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** <p> */
    class Director {
        constructor(...args: any[]);
    }
    interface Director {
        /** calculates delta time since last time it was called */
        calculateDeltaTime(...args: any[]): any;
        /** Converts a view coordinate to an WebGL coordinate<br/> */
        convertToGL(uiPoint: cc.Point, ...args: any[]): cc.Point;
        /** Converts an WebGL coordinate to a view coordinate<br/> */
        convertToUI(glPoint: cc.Point, ...args: any[]): cc.Point;
        /** Draw the scene. This method is called every frame. Don't call it manually. */
        drawScene(...args: any[]): any;
        /** End the life of director in the next frame */
        end(...args: any[]): any;
        /** Returns the size in pixels of the surface. It could be different than the screen size.<br/> */
        getContentScaleFactor(...args: any[]): number;
        /** This object will be visited after the main scene is visited.<br/> */
        getNotificationNode(...args: any[]): cc.Node;
        /** Returns the size of the WebGL view in points.<br/> */
        getWinSize(...args: any[]): cc.Size;
        /** Returns the size of the OpenGL view in pixels.<br/> */
        getWinSizeInPixels(...args: any[]): cc.Size;
        /** Returns the visible size of the running scene */
        getVisibleSize(...args: any[]): cc.Size;
        /** Returns the visible origin of the running scene */
        getVisibleOrigin(...args: any[]): cc.Point;
        /** Returns the z eye, only available in WebGL mode */
        getZEye(...args: any[]): number;
        /** Pause the director's ticker */
        pause(...args: any[]): any;
        /** Pops out a scene from the queue.<br/> */
        popScene(...args: any[]): any;
        /** Removes cached all cocos2d cached data. It will purge the cc.textureCache, cc.spriteFrameCache, cc.animationCache */
        purgeCachedData(...args: any[]): any;
        /** Purge the cc.director itself, including unschedule all schedule, remove all event listeners, clean up and exit the running scene, stops all animations, clear cached data. */
        purgeDirector(...args: any[]): any;
        /** Suspends the execution of the running scene, pushing it on the stack of suspended scenes.<br/> */
        pushScene(scene: cc.Scene, ...args: any[]): any;
        /** Run a scene. Replaces the running scene with a new one or enter the first scene. */
        runScene(scene: cc.Scene, ...args: any[]): any;
        /** Resume director after pause, if the current scene is not paused, nothing will happen. */
        resume(...args: any[]): any;
        /** The size in pixels of the surface. It could be different than the screen size.<br/> */
        setContentScaleFactor(scaleFactor: number, ...args: any[]): any;
        /** Enables or disables WebGL depth test.<br/> */
        setDepthTest(on: boolean, ...args: any[]): any;
        /** set color for clear screen.<br/> */
        setClearColor(clearColor: cc.Color, ...args: any[]): any;
        /** Sets the default values based on the CCConfiguration info */
        setDefaultValues(...args: any[]): any;
        /** Sets whether next delta time equals to zero */
        setNextDeltaTimeZero(nextDeltaTimeZero: boolean, ...args: any[]): any;
        /** Starts the registered next scene */
        setNextScene(...args: any[]): any;
        /** Sets Notification Node */
        setNotificationNode(node: cc.Node, ...args: any[]): any;
        /** Returns the cc.director delegate. */
        getDelegate(...args: any[]): cc.DirectorDelegate;
        /** Sets the cc.director delegate. It shall implement the CCDirectorDelegate protocol */
        setDelegate(delegate: any, ...args: any[]): cc.DirectorDelegate;
        /** Sets the view, where everything is rendered, do not call this function.<br/> */
        setOpenGLView(openGLView: any, ...args: any[]): any;
        /** Sets an OpenGL projection.<br/> */
        setProjection(projection: number, ...args: any[]): any;
        /** Update the view port.<br/> */
        setViewport(...args: any[]): any;
        /** Get the CCEGLView, where everything is rendered.<br/> */
        getOpenGLView(...args: any[]): any;
        /** Sets an OpenGL projection.<br/> */
        getProjection(...args: any[]): number;
        /** Enables/disables OpenGL alpha blending.<br/> */
        setAlphaBlending(on: boolean, ...args: any[]): any;
        /** Returns whether or not the replaced scene will receive the cleanup message.<br> */
        isSendCleanupToScene(...args: any[]): boolean;
        /** Returns current running Scene. Director can only run one Scene at the time */
        getRunningScene(...args: any[]): cc.Scene;
        /** Returns the FPS value */
        getAnimationInterval(...args: any[]): number;
        /** Returns whether or not to display the FPS informations */
        isDisplayStats(...args: any[]): boolean;
        /** Sets whether display the FPS on the bottom-left corner */
        setDisplayStats(displayStats: boolean, ...args: any[]): any;
        /** Returns seconds per frame */
        getSecondsPerFrame(...args: any[]): number;
        /** Returns whether next delta time equals to zero */
        isNextDeltaTimeZero(...args: any[]): boolean;
        /** Returns whether or not the Director is paused */
        isPaused(...args: any[]): boolean;
        /** Returns how many frames were called since the director started */
        getTotalFrames(...args: any[]): number;
        /** Pops out all scenes from the queue until the root scene in the queue. <br/> */
        popToRootScene(...args: any[]): any;
        /** Pops out all scenes from the queue until it reaches "level".                             <br/> */
        popToSceneStackLevel(level: number, ...args: any[]): any;
        /** Returns the cc.Scheduler associated with this director */
        getScheduler(...args: any[]): cc.Scheduler;
        /** Sets the cc.Scheduler associated with this director */
        setScheduler(scheduler: cc.Scheduler, ...args: any[]): any;
        /** Returns the cc.ActionManager associated with this director */
        getActionManager(...args: any[]): cc.ActionManager;
        /** Sets the cc.ActionManager associated with this director */
        setActionManager(actionManager: cc.ActionManager, ...args: any[]): any;
        /** Returns the delta time since last frame */
        getDeltaTime(...args: any[]): number;
        /** Starts Animation */
        startAnimation(...args: any[]): any;
        /** Run main loop of director */
        mainLoop(...args: any[]): any;
        /** Stops animation */
        stopAnimation(...args: any[]): any;
        /** Sets animation interval */
        setAnimationInterval(value: number, ...args: any[]): any;
        ctor(...args: any[]): any;
        init(...args: any[]): any;
    }
    /** ************************************************ */
    class DisplayLinkDirector {
        constructor(...args: any[]);
    }
    interface DisplayLinkDirector {
        startAnimation(...args: any[]): any;
        mainLoop(...args: any[]): any;
        stopAnimation(...args: any[]): any;
        setAnimationInterval(value: any, ...args: any[]): any;
    }
    /** ************************************************************************* */
    const g_NumberOfDraws: any;
    /** Default fps is 60 */
    const defaultFPS: number;
    namespace Director {
        function _getInstance(...args: any[]): any;
        /** The event projection changed of cc.Director */
        const EVENT_PROJECTION_CHANGED: any;
        /** The event after update of cc.Director */
        const EVENT_AFTER_UPDATE: any;
        /** The event after visit of cc.Director */
        const EVENT_AFTER_VISIT: any;
        /** The event after draw of cc.Director */
        const EVENT_AFTER_DRAW: any;
        /** Constant for 2D projection (orthogonal projection) */
        const PROJECTION_2D: number;
        /** Constant for 3D projection with a fovy=60, znear=0.5f and zfar=1500. */
        const PROJECTION_3D: number;
        /** Constant for custom projection, if cc.Director's projection set to it, it calls "updateProjection" on the projection delegate. */
        const PROJECTION_CUSTOM: number;
        /** Constant for default projection of cc.Director, default projection is 2D projection */
        const PROJECTION_DEFAULT: number;
        const firstUseDirector: any;
        const sharedDirector: cc.DisplayLinkDirector;
    }
    namespace renderer {
        const assignedZ: any;
    }
}
