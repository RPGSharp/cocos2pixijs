// Type declarations for src/cocos2d/transitions/CCTransitionPageTurn.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** <p> A transition which peels back the bottom right hand corner of a scene<br/> */
    class TransitionPageTurn {
        constructor(t: number, scene?: cc.Scene, backwards?: boolean, ...args: any[]);
    }
    interface TransitionPageTurn extends cc.TransitionScene {
        _back: boolean;
        ctor(...args: any[]): any;
        /** Creates a base transition with duration and incoming scene.<br/> */
        initWithDuration(t?: any, scene?: any, backwards?: any, ...args: any[]): any;
        actionWithSize(vector: cc.Size, ...args: any[]): cc.ReverseTime | cc.TransitionScene;
        /** custom on enter */
        onEnter(...args: any[]): any;
        visit(...args: any[]): any;
    }
    namespace TransitionPageTurn {
        /** Creates a base transition with duration and incoming scene.<br/>
         * @deprecated since v3.0,please use new cc.TransitionPageTurn(t, scene, backwards) instead. */
        function create(t: number, scene?: cc.Scene, backwards?: boolean, ...args: any[]): cc.TransitionPageTurn;
    }
}
