// Type declarations for src/cocos2d/clipping-nodes/CCClippingNode.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** <p> */
    class ClippingNode {
        constructor(stencil?: cc.Node, ...args: any[]);
    }
    interface ClippingNode extends cc.Node {
        /** Threshold for alpha value. */
        alphaThreshold: number;
        /** Indicate whether in inverted mode. */
        inverted: boolean;
        /** he cc.Node to use as a stencil to do the clipping. */
        stencil: cc.Node;
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. */
        ctor(...args: any[]): any;
        /** <p> */
        onEnter(...args: any[]): any;
        /** <p> */
        onEnterTransitionDidFinish(...args: any[]): any;
        /** <p> */
        onExitTransitionDidStart(...args: any[]): any;
        /** <p> */
        onExit(...args: any[]): any;
        /** <p> */
        getAlphaThreshold(...args: any[]): number;
        /** set alpha threshold. */
        setAlphaThreshold(alphaThreshold: number, ...args: any[]): any;
        /** <p> */
        isInverted(...args: any[]): boolean;
        /** set whether or not invert of stencil */
        setInverted(inverted: boolean, ...args: any[]): any;
        /** The cc.Node to use as a stencil to do the clipping.                                   <br/> */
        getStencil(...args: any[]): cc.Node;
        /** Set stencil. */
        setStencil(stencil: cc.Node, ...args: any[]): any;
        visit(parent?: any, ...args: any[]): any;
    }
    /** the value of stencil bits. */
    const stencilBits: number;
    namespace ClippingNode {
        /** Creates and initializes a clipping node with an other node as its stencil. <br/>
         * @deprecated since v3.0, please use "new cc.ClippingNode(stencil)" instead */
        function create(stencil?: cc.Node, ...args: any[]): cc.ClippingNode;
    }
}
