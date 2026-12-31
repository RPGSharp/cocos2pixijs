// Type declarations for src/extensions/ccb-reader/CCBAnimationManager.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    class BuilderAnimationManagerDelegate {
        constructor(...args: any[]);
    }
    interface BuilderAnimationManagerDelegate extends cc.Class {
        completedAnimationSequenceNamed(name: any, ...args: any[]): any;
    }
    class BuilderAnimationManager {
        constructor(...args: any[]);
    }
    interface BuilderAnimationManager extends cc.Class {
        ctor(...args: any[]): any;
        init(...args: any[]): any;
        getSequences(...args: any[]): any;
        setSequences(seqs: any, ...args: any[]): any;
        getAutoPlaySequenceId(...args: any[]): any;
        setAutoPlaySequenceId(autoPlaySequenceId: any, ...args: any[]): any;
        getRootNode(...args: any[]): any;
        setRootNode(rootNode: any, ...args: any[]): any;
        getOwner(...args: any[]): any;
        setOwner(owner: any, ...args: any[]): any;
        addDocumentCallbackNode(node: any, ...args: any[]): any;
        addDocumentCallbackName(name: any, ...args: any[]): any;
        addDocumentCallbackControlEvents(controlEvents: any, ...args: any[]): any;
        addDocumentOutletNode(node: any, ...args: any[]): any;
        addDocumentOutletName(name: any, ...args: any[]): any;
        setDocumentControllerName(name: any, ...args: any[]): any;
        getDocumentControllerName(...args: any[]): any;
        getDocumentCallbackNames(...args: any[]): any;
        getDocumentCallbackNodes(...args: any[]): any;
        getDocumentCallbackControlEvents(...args: any[]): any;
        getDocumentOutletNames(...args: any[]): any;
        getDocumentOutletNodes(...args: any[]): any;
        getLastCompletedSequenceName(...args: any[]): any;
        getKeyframeCallbacks(...args: any[]): any;
        getRootContainerSize(...args: any[]): any;
        setRootContainerSize(rootContainerSize: any, ...args: any[]): any;
        getDelegate(...args: any[]): any;
        setDelegate(delegate: any, ...args: any[]): any;
        getRunningSequenceName(...args: any[]): any;
        getContainerSize(node: any, ...args: any[]): any;
        addNode(node: any, seq?: any, ...args: any[]): any;
        setBaseValue(value: any, node?: any, propName?: any, ...args: any[]): any;
        moveAnimationsFromNode(fromNode: any, toNode?: any, ...args: any[]): any;
        getActionForCallbackChannel(channel: any, ...args: any[]): any;
        getActionForSoundChannel(channel: any, ...args: any[]): any;
        runAnimationsForSequenceNamed(name: any, ...args: any[]): any;
        runAnimationsForSequenceNamedTweenDuration(name: any, tweenDuration?: any, ...args: any[]): any;
        runAnimationsForSequenceIdTweenDuration(nSeqId: any, tweenDuration?: any, ...args: any[]): any;
        runAnimations(name: any, tweenDuration?: any, ...args: any[]): any;
        setAnimationCompletedCallback(target: any, callbackFunc?: any, ...args: any[]): any;
        setCompletedAnimationCallback(target: any, callbackFunc?: any, ...args: any[]): any;
        setCallFunc(callFunc: any, callbackNamed?: any, ...args: any[]): any;
        debug(...args: any[]): any;
    }
    class BuilderSetSpriteFrame {
        constructor(...args: any[]);
    }
    interface BuilderSetSpriteFrame extends cc.ActionInstant {
        initWithSpriteFrame(spriteFrame: any, ...args: any[]): any;
        update(time?: any, ...args: any[]): any;
    }
    class BuilderRotateTo {
        constructor(...args: any[]);
    }
    interface BuilderRotateTo extends cc.ActionInterval {
        initWithDuration(duration?: any, angle?: any, ...args: any[]): any;
        update(time?: any, ...args: any[]): any;
        startWithTarget(node?: any, ...args: any[]): any;
    }
    class BuilderRotateXTo {
        constructor(...args: any[]);
    }
    interface BuilderRotateXTo extends cc.ActionInterval {}
    class BuilderRotateYTo {
        constructor(...args: any[]);
    }
    interface BuilderRotateYTo extends cc.ActionInterval {}
    class BuilderSoundEffect {
        constructor(...args: any[]);
    }
    interface BuilderSoundEffect extends cc.ActionInstant {
        init(file: any, ...args: any[]): any;
        update(dt?: any, ...args: any[]): any;
    }
    namespace BuilderSetSpriteFrame {
        function create(...args: any[]): any;
    }
    namespace BuilderRotateTo {
        function create(...args: any[]): any;
    }
    namespace BuilderRotateXTo {
        function create(...args: any[]): any;
    }
    namespace BuilderRotateYTo {
        function create(...args: any[]): any;
    }
    namespace BuilderSoundEffect {
        function create(...args: any[]): any;
    }
}
