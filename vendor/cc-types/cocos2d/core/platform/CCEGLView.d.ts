// Type declarations for src/cocos2d/core/platform/CCEGLView.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** cc.view is the singleton object which represents the game window.<br/> */
    class EGLView {
        constructor(...args: any[]);
    }
    interface EGLView extends cc.Class {
        /** Constructor of cc.EGLView */
        ctor(...args: any[]): any;
        /** <p> */
        setTargetDensityDPI(densityDPI: string, ...args: any[]): any;
        /** Returns the current target-densitydpi value of cc.view. */
        getTargetDensityDPI(...args: any[]): string;
        /** Sets whether resize canvas automatically when browser's size changed.<br/> */
        resizeWithBrowserSize(enabled: boolean, ...args: any[]): any;
        /** Sets the callback function for cc.view's resize action,<br/> */
        setResizeCallback(callback: Function | null, ...args: any[]): any;
        /** Sets the orientation of the game, it can be landscape, portrait or auto. */
        setOrientation(orientation: number, ...args: any[]): any;
        /** Sets whether the engine modify the "viewport" meta in your web page.<br/> */
        adjustViewPort(enabled: boolean, ...args: any[]): any;
        /** Retina support is enabled by default for Apple device but disabled for other devices,<br/> */
        enableRetina(enabled: boolean, ...args: any[]): any;
        /** Check whether retina display is enabled.<br/> */
        isRetinaEnabled(...args: any[]): boolean;
        /** If enabled, the application will try automatically to enter full screen mode on mobile devices<br/> */
        enableAutoFullScreen(enabled: boolean, ...args: any[]): any;
        /** Check whether auto full screen is enabled.<br/> */
        isAutoFullScreenEnabled(...args: any[]): boolean;
        /** Get whether render system is ready(no matter opengl or canvas),<br/> */
        isOpenGLReady(...args: any[]): boolean;
        /** Empty function, kept for V3.13 API compatibility. */
        centerWindow(...args: any[]): any;
        /** Force destroying EGL view, subclass must implement this method. */
        end(...args: any[]): any;
        /** Exchanges the front and back buffers, subclass must implement this method. */
        swapBuffers(...args: any[]): any;
        /** Open or close IME keyboard , subclass must implement this method. */
        setIMEKeyboardState(isOpen: boolean, ...args: any[]): any;
        /** Sets the resolution translate on EGLView */
        setContentTranslateLeftTop(offsetLeft: number, offsetTop?: number, ...args: any[]): any;
        /** Returns the resolution translate on EGLView */
        getContentTranslateLeftTop(...args: any[]): any;
        /** Returns the canvas size of the view.<br/> */
        getCanvasSize(...args: any[]): cc.Size;
        /** Returns the frame size of the view.<br/> */
        getFrameSize(...args: any[]): cc.Size;
        /** On native, it sets the frame size of view.<br/> */
        setFrameSize(width: number, height?: number, ...args: any[]): any;
        /** Returns the visible area size of the view port. */
        getVisibleSize(...args: any[]): cc.Size;
        /** Returns the visible area size of the view port. */
        getVisibleSizeInPixel(...args: any[]): cc.Size;
        /** Returns the visible origin of the view port. */
        getVisibleOrigin(...args: any[]): cc.Point;
        /** Returns the visible origin of the view port. */
        getVisibleOriginInPixel(...args: any[]): cc.Point;
        /** Returns whether developer can set content's scale factor. */
        canSetContentScaleFactor(...args: any[]): boolean;
        /** Returns the current resolution policy */
        getResolutionPolicy(...args: any[]): cc.ResolutionPolicy;
        /** Sets the current resolution policy */
        setResolutionPolicy(resolutionPolicy: cc.ResolutionPolicy | number, ...args: any[]): any;
        /** Sets the resolution policy with designed view size in points.<br/> */
        setDesignResolutionSize(width: number, height?: number, resolutionPolicy?: cc.ResolutionPolicy | number, ...args: any[]): any;
        /** Returns the designed size for the view. */
        getDesignResolutionSize(...args: any[]): cc.Size;
        /** Sets the document body to desired pixel resolution and fit the game content to it. */
        setRealPixelResolution(width: number, height?: number, resolutionPolicy?: cc.ResolutionPolicy | number, ...args: any[]): any;
        /** Sets view port rectangle with points. */
        setViewPortInPoints(x: number, y?: number, w?: number, h?: number, ...args: any[]): any;
        /** Sets Scissor rectangle with points. */
        setScissorInPoints(x: number, y?: number, w?: number, h?: number, ...args: any[]): any;
        /** Returns whether GL_SCISSOR_TEST is enable */
        isScissorEnabled(...args: any[]): boolean;
        /** Returns the current scissor rectangle */
        getScissorRect(...args: any[]): cc.Rect;
        /** Sets the name of the view */
        setViewName(viewName: string, ...args: any[]): any;
        /** Returns the name of the view */
        getViewName(...args: any[]): string;
        /** Returns the view port rectangle. */
        getViewPortRect(...args: any[]): cc.Rect;
        /** Returns scale factor of the horizontal direction (X axis). */
        getScaleX(...args: any[]): number;
        /** Returns scale factor of the vertical direction (Y axis). */
        getScaleY(...args: any[]): number;
        /** Returns device pixel ratio for retina display. */
        getDevicePixelRatio(...args: any[]): number;
        /** Returns the real location in view for a translation based on a related position */
        convertToLocationInView(tx: number, ty?: number, relatedPos?: any, ...args: any[]): cc.Point;
        setDocumentPixelWidth(width: any, ...args: any[]): any;
        initialize(...args: any[]): any;
        setFrameZoomFactor(zoomFactor: any, ...args: any[]): any;
    }
    /** <p>cc.ContainerStrategy class is the root strategy class of container's scale strategy, */
    class ContainerStrategy {
        constructor(...args: any[]);
    }
    interface ContainerStrategy extends cc.Class {
        /** Manipulation before appling the strategy */
        preApply(view: any, ...args: any[]): any;
        /** Function to apply this strategy */
        apply(view: any, designedResolution?: cc.Size, ...args: any[]): any;
        /** Manipulation after applying the strategy */
        postApply(view: any, ...args: any[]): any;
    }
    /** <p>cc.ContentStrategy class is the root strategy class of content's scale strategy, */
    class ContentStrategy {
        constructor(...args: any[]);
    }
    interface ContentStrategy extends cc.Class {
        /** Manipulation before applying the strategy */
        preApply(view: any, ...args: any[]): any;
        /** Function to apply this strategy */
        apply(view: any, designedResolution?: cc.Size, ...args: any[]): any;
        /** Manipulation after applying the strategy */
        postApply(view: any, ...args: any[]): any;
    }
    /** <p>cc.ResolutionPolicy class is the root strategy class of scale strategy, */
    class ResolutionPolicy {
        constructor(containerStg: cc.ContainerStrategy, contentStg?: cc.ContentStrategy, ...args: any[]);
    }
    interface ResolutionPolicy extends cc.Class {
        /** Constructor of cc.ResolutionPolicy */
        ctor(...args: any[]): any;
        /** Manipulation before applying the resolution policy */
        preApply(view: any, ...args: any[]): any;
        /** Function to apply this resolution policy */
        apply(view: any, designedResolution?: cc.Size, ...args: any[]): any;
        /** Manipulation after appyling the strategy */
        postApply(view: any, ...args: any[]): any;
        /** Setup the container's scale strategy */
        setContainerStrategy(containerStg: cc.ContainerStrategy, ...args: any[]): any;
        /** Setup the content's scale strategy */
        setContentStrategy(contentStg: cc.ContentStrategy, ...args: any[]): any;
    }
    const Touches: any[];
    const TouchesIntergerDict: any;
    const DENSITYDPI_DEVICE: any;
    const DENSITYDPI_HIGH: any;
    const DENSITYDPI_MEDIUM: any;
    const DENSITYDPI_LOW: any;
    interface EGLView {
        _orientationChanging: any;
    }
    namespace EGLView {
        function _getInstance(...args: any[]): any;
    }
    namespace ResolutionPolicy {
        const EXACT_FIT: number;
        const NO_BORDER: number;
        const SHOW_ALL: number;
        const FIXED_HEIGHT: number;
        const FIXED_WIDTH: number;
        const UNKNOWN: number;
    }
    namespace renderer {
        const _allNeedDraw: any;
    }
    namespace ContainerStrategy {
        const EQUAL_TO_FRAME: any;
        const PROPORTION_TO_FRAME: any;
        const ORIGINAL_CONTAINER: any;
    }
    namespace ContentStrategy {
        const EXACT_FIT: any;
        const SHOW_ALL: any;
        const NO_BORDER: any;
        const FIXED_HEIGHT: any;
        const FIXED_WIDTH: any;
    }
}
