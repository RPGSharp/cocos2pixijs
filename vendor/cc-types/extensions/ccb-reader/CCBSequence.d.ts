// Type declarations for src/extensions/ccb-reader/CCBSequence.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** ************************************************************************* */
    class BuilderSequence {
        constructor(...args: any[]);
    }
    interface BuilderSequence {
        ctor(...args: any[]): any;
        getDuration(...args: any[]): any;
        setDuration(duration: any, ...args: any[]): any;
        getName(...args: any[]): any;
        setName(name: any, ...args: any[]): any;
        getSequenceId(...args: any[]): any;
        setSequenceId(sequenceId: any, ...args: any[]): any;
        getChainedSequenceId(...args: any[]): any;
        setChainedSequenceId(chainedSequenceId: any, ...args: any[]): any;
        getCallbackChannel(...args: any[]): any;
        setCallbackChannel(channel: any, ...args: any[]): any;
        getSoundChannel(...args: any[]): any;
        setSoundChannel(channel: any, ...args: any[]): any;
    }
    class BuilderSequenceProperty {
        constructor(...args: any[]);
    }
    interface BuilderSequenceProperty extends cc.Class {
        ctor(...args: any[]): any;
        init(...args: any[]): any;
        getName(...args: any[]): any;
        setName(name: any, ...args: any[]): any;
        getType(...args: any[]): any;
        setType(type: any, ...args: any[]): any;
        getKeyframes(...args: any[]): any;
    }
}
