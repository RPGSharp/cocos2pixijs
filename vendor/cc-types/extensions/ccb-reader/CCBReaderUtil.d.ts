// Type declarations for src/extensions/ccb-reader/CCBReaderUtil.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** ************************************************************************* */
    class NodeLoaderListener {
        constructor(...args: any[]);
    }
    interface NodeLoaderListener {
        onNodeLoaded(node: any, nodeLoader?: any, ...args: any[]): any;
    }
    class BuilderMemberVariableAssigner {
        constructor(...args: any[]);
    }
    interface BuilderMemberVariableAssigner {
        /** The callback function of assigning member variable.          <br/> */
        onAssignCCBMemberVariable(target: any, memberVariableName?: any, node?: cc.Node, ...args: any[]): boolean;
        /** The callback function of assigning custom properties. */
        onAssignCCBCustomProperty(target: any, memberVariableName?: any, value?: any, ...args: any[]): boolean;
    }
    class BuilderSelectorResolver {
        constructor(...args: any[]);
    }
    interface BuilderSelectorResolver extends cc.Class {
        onResolveCCBCCMenuItemSelector(target: any, selectorName?: any, ...args: any[]): any;
        onResolveCCBCCCallFuncSelector(target: any, selectorName?: any, ...args: any[]): any;
        onResolveCCBCCControlSelector(target: any, selectorName?: any, ...args: any[]): any;
    }
    class BuilderScriptOwnerProtocol {
        constructor(...args: any[]);
    }
    interface BuilderScriptOwnerProtocol extends cc.Class {
        createNew(...args: any[]): any;
    }
}
