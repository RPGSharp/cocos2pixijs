// Type declarations for src/cocos2d/core/base-nodes/CCNode.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** <p>cc.Node is the root class of all node. Anything that gets drawn or contains things that get drawn is a cc.Node.<br/> */
    class Node {
        constructor(...args: any[]);
    }
    interface Node extends cc.Class {
        /** x axis position of node */
        x: number;
        /** y axis position of node */
        y: number;
        /** Width of node */
        width: number;
        /** Height of node */
        height: number;
        /** Anchor point's position on x axis */
        anchorX: number;
        /** Anchor point's position on y axis */
        anchorY: number;
        /** Indicate whether ignore the anchor point property for positioning */
        ignoreAnchor: boolean;
        /** Skew x */
        skewX: number;
        /** Skew y */
        skewY: number;
        /** Z order in depth which stands for the drawing order */
        zIndex: number;
        /** WebGL Z vertex of this node, z order works OK if all the nodes uses the same openGL Z vertex */
        vertexZ: number;
        /** Rotation of node */
        rotation: number;
        /** Rotation on x axis */
        rotationX: number;
        /** Rotation on y axis */
        rotationY: number;
        /** Scale of node */
        scale: number;
        /** Scale on x axis */
        scaleX: number;
        /** Scale on y axis */
        scaleY: number;
        /** Indicate whether node is visible or not */
        visible: boolean;
        /** Color of node, default value is white: (255, 255, 255) */
        color: cc.Color;
        /** Indicate whether node's color value affect its child nodes, default value is false */
        cascadeColor: boolean;
        /** Opacity of node, default value is 255 */
        opacity: number;
        /** Indicate whether opacity affect the color value, default value is false */
        opacityModifyRGB: boolean;
        /** Indicate whether node's opacity value affect its child nodes, default value is false */
        cascadeOpacity: boolean;
        /** <@readonly> All children nodes */
        children: any[];
        /** <@readonly> Number of children */
        childrenCount: number;
        /** Parent node */
        parent: cc.Node;
        /** <@readonly> Indicate whether node is running or not */
        running: boolean;
        /** Tag of node */
        tag: number;
        /** Custom user data */
        userData: any;
        /** User assigned CCObject, similar to userData, but instead of holding a void* it holds an id */
        userObject: any;
        /** The arrival order, indicates which children is added previously */
        arrivalOrder: number;
        /** The CCActionManager object that is used by all actions. */
        actionManager: cc.ActionManager;
        /** cc.Scheduler used to schedule all "updates" and timers. */
        scheduler: cc.Scheduler;
        /** grid object that is used when applying effects */
        grid: cc.GridBase;
        /** The shader program currently used for this node */
        shaderProgram: cc.GLProgram;
        /** The state of OpenGL server side */
        glServerState: number;
        /** Constructor function, override it to extend the construction behavior, remember to call "this._super()" in the extended "ctor" function. */
        ctor(...args: any[]): any;
        /** Initializes the instance of cc.Node */
        init(...args: any[]): any;
        /** <p>Properties configuration function </br> */
        attr(attrs: any, ...args: any[]): any;
        /** <p>Returns the skew degrees in X </br> */
        getSkewX(...args: any[]): number;
        /** <p> */
        setSkewX(newSkewX: number, ...args: any[]): any;
        /** <p>Returns the skew degrees in Y               <br/> */
        getSkewY(...args: any[]): number;
        /** <p> */
        setSkewY(newSkewY: number, ...args: any[]): any;
        /** <p> LocalZOrder is the 'key' used to sort the node relative to its siblings.                                    <br/> */
        setLocalZOrder(localZOrder: number, ...args: any[]): any;
        /** Returns the local Z order of this node. */
        getLocalZOrder(...args: any[]): number;
        /** Returns z order of this node
         * @deprecated since 3.0, please use getLocalZOrder instead */
        getZOrder(...args: any[]): number;
        /** <p>
         * @deprecated since 3.0, please use setLocalZOrder instead */
        setZOrder(z: number, ...args: any[]): any;
        /** <p>Defines the oder in which the nodes are renderer.                                                                               <br/> */
        setGlobalZOrder(globalZOrder: number, ...args: any[]): any;
        /** Return the Node's Global Z Order. */
        getGlobalZOrder(...args: any[]): any;
        /** Returns WebGL Z vertex of this node. */
        getVertexZ(...args: any[]): number;
        /** <p> */
        setVertexZ(Var: number, ...args: any[]): any;
        /** Returns the rotation (angle) of the node in degrees. 0 is the default rotation angle. Positive values rotate node clockwise. */
        getRotation(...args: any[]): number;
        /** <p> */
        setRotation(newRotation: number, ...args: any[]): any;
        /** Returns the X axis rotation (angle) which represent a horizontal rotational skew of the node in degrees. <br/> */
        getRotationX(...args: any[]): number;
        /** <p> */
        setRotationX(rotationX: number, ...args: any[]): any;
        /** Returns the Y axis rotation (angle) which represent a vertical rotational skew of the node in degrees. <br/> */
        getRotationY(...args: any[]): number;
        /** <p> */
        setRotationY(rotationY: any, ...args: any[]): any;
        /** Returns the scale factor of the node. */
        getScale(...args: any[]): number;
        /** Sets the scale factor of the node. 1.0 is the default scale factor. This function can modify the X and Y scale at the same time. */
        setScale(scale: number, scaleY?: number, ...args: any[]): any;
        /** Returns the scale factor on X axis of this node */
        getScaleX(...args: any[]): number;
        /** <p> */
        setScaleX(newScaleX: number, ...args: any[]): any;
        /** Returns the scale factor on Y axis of this node */
        getScaleY(...args: any[]): number;
        /** <p> */
        setScaleY(newScaleY: number, ...args: any[]): any;
        /** <p> */
        setPosition(newPosOrxValue: cc.Point | number, yValue?: number, ...args: any[]): any;
        /** <p> */
        setNormalizedPosition(posOrX: cc.Point | number, y?: number, ...args: any[]): any;
        /** <p>Returns a copy of the position (x,y) of the node in cocos2d coordinates. (0,0) is the left-bottom corner.</p> */
        getPosition(...args: any[]): cc.Point;
        /** returns the normalized position */
        getNormalizedPosition(...args: any[]): cc.Point;
        /** <p>Returns the x axis position of the node in cocos2d coordinates.</p> */
        getPositionX(...args: any[]): number;
        /** <p>Sets the x axis position of the node in cocos2d coordinates.</p> */
        setPositionX(x: number, ...args: any[]): any;
        /** <p>Returns the y axis position of the node in cocos2d coordinates.</p> */
        getPositionY(...args: any[]): number;
        /** <p>Sets the y axis position of the node in cocos2d coordinates.</p> */
        setPositionY(y: number, ...args: any[]): any;
        /** Returns the amount of children. */
        getChildrenCount(...args: any[]): number;
        /** Returns an array of all children  <br/> */
        getChildren(...args: any[]): any[];
        /** Returns if the node is visible */
        isVisible(...args: any[]): boolean;
        /** Sets whether the node is visible <br/> */
        setVisible(visible: boolean, ...args: any[]): any;
        /** <p>Returns a copy of the anchor point.<br/> */
        getAnchorPoint(...args: any[]): cc.Point;
        /** <p> */
        setAnchorPoint(point: cc.Point | number, y?: number, ...args: any[]): any;
        /** Returns a copy of the anchor point in absolute pixels.  <br/> */
        getAnchorPointInPoints(...args: any[]): cc.Point;
        /** <p>Returns a copy the untransformed size of the node. <br/> */
        getContentSize(...args: any[]): cc.Size;
        /** <p> */
        setContentSize(size: cc.Size | number, height?: number, ...args: any[]): any;
        /** <p> */
        isRunning(...args: any[]): boolean;
        /** Returns a reference to the parent node */
        getParent(...args: any[]): cc.Node;
        /** Sets the parent node */
        setParent(parent: cc.Node, ...args: any[]): any;
        /** Returns whether the anchor point will be ignored when you position this node.<br/> */
        isIgnoreAnchorPointForPosition(...args: any[]): boolean;
        /** <p> */
        ignoreAnchorPointForPosition(newValue: boolean, ...args: any[]): any;
        /** Returns a tag that is used to identify the node easily. */
        getTag(...args: any[]): number;
        /** Changes the tag that is used to identify the node easily. <br/> */
        setTag(tag: number, ...args: any[]): any;
        /** Changes the name that is used to identify the node easily. */
        setName(name: string, ...args: any[]): any;
        /** Returns a string that is used to identify the node. */
        getName(...args: any[]): any;
        /** <p> */
        getUserData(...args: any[]): any;
        /** <p> */
        setUserData(Var: any, ...args: any[]): any;
        /** Returns a user assigned cocos2d object.                             <br/> */
        getUserObject(...args: any[]): any;
        /** <p> */
        setUserObject(newValue: any, ...args: any[]): any;
        /** Returns the arrival order, indicates which children should be added previously. */
        getOrderOfArrival(...args: any[]): number;
        /** <p> */
        setOrderOfArrival(Var: number, ...args: any[]): any;
        /** <p>Returns the CCActionManager object that is used by all actions.<br/> */
        getActionManager(...args: any[]): cc.ActionManager;
        /** <p>Sets the cc.ActionManager object that is used by all actions. </p> */
        setActionManager(actionManager: cc.ActionManager, ...args: any[]): any;
        /** <p> */
        getScheduler(...args: any[]): cc.Scheduler;
        /** <p> */
        setScheduler(scheduler: any, ...args: any[]): any;
        /** Returns a "local" axis aligned bounding box of the node. <br/>
         * @deprecated since v3.0, please use getBoundingBox instead */
        boundingBox(...args: any[]): cc.Rect;
        /** Returns a "local" axis aligned bounding box of the node. <br/> */
        getBoundingBox(...args: any[]): cc.Rect;
        /** Stops all running actions and schedulers */
        cleanup(...args: any[]): any;
        /** Returns a child from the container given its tag */
        getChildByTag(aTag: number, ...args: any[]): cc.Node;
        /** Returns a child from the container given its name */
        getChildByName(name: string, ...args: any[]): cc.Node;
        /** <p>"add" logic MUST only be in this method <br/> </p> */
        addChild(child: cc.Node, localZOrder?: number, tag?: number | string, ...args: any[]): any;
        /** Remove itself from its parent node. If cleanup is true, then also remove all actions and callbacks. <br/> */
        removeFromParent(cleanup?: boolean, ...args: any[]): any;
        /** Removes this node itself from its parent node.  <br/>
         * @deprecated since v3.0, please use removeFromParent() instead */
        removeFromParentAndCleanup(cleanup?: boolean, ...args: any[]): any;
        /** <p>Removes a child from the container. It will also cleanup all running actions depending on the cleanup parameter. </p> */
        removeChild(child: cc.Node, cleanup?: boolean, ...args: any[]): any;
        /** Removes a child from the container by tag value. It will also cleanup all running actions depending on the cleanup parameter. */
        removeChildByTag(tag: number, cleanup?: boolean, ...args: any[]): any;
        /** Removes all children from the container and do a cleanup all running actions depending on the cleanup parameter. */
        removeAllChildrenWithCleanup(cleanup?: boolean, ...args: any[]): any;
        /** Removes all children from the container and do a cleanup all running actions depending on the cleanup parameter. <br/> */
        removeAllChildren(cleanup?: boolean, ...args: any[]): any;
        /** Reorders a child according to a new z value. <br/> */
        reorderChild(child: cc.Node, zOrder?: number, ...args: any[]): any;
        /** <p> */
        sortAllChildren(...args: any[]): any;
        /** Render function using the canvas 2d context or WebGL context, internal usage only, please do not call this function */
        draw(ctx: CanvasRenderingContext2D | WebGLRenderingContext, ...args: any[]): any;
        /** <p> */
        onEnter(...args: any[]): any;
        /** <p> */
        onEnterTransitionDidFinish(...args: any[]): any;
        /** <p>callback that is called every time the cc.Node leaves the 'stage'.  <br/> */
        onExitTransitionDidStart(...args: any[]): any;
        /** <p> */
        onExit(...args: any[]): any;
        /** Executes an action, and returns the action that is executed.<br/> */
        runAction(action: cc.Action, ...args: any[]): cc.Action;
        /** Stops and removes all actions from the running action list . */
        stopAllActions(...args: any[]): any;
        /** Stops and removes an action from the running action list. */
        stopAction(action: cc.Action, ...args: any[]): any;
        /** Removes an action from the running action list by its tag. */
        stopActionByTag(tag: number, ...args: any[]): any;
        /** Returns an action from the running action list by its tag. */
        getActionByTag(tag: number, ...args: any[]): cc.Action;
        /** <p>Returns the numbers of actions that are running plus the ones that are schedule to run (actions in actionsToAdd and actions arrays).<br/> */
        getNumberOfRunningActions(...args: any[]): number;
        /** <p>schedules the "update" method.                                                                           <br/> */
        scheduleUpdate(...args: any[]): any;
        /** <p> */
        scheduleUpdateWithPriority(priority: number, ...args: any[]): any;
        /** Unschedules the "update" method. */
        unscheduleUpdate(...args: any[]): any;
        /** <p>Schedules a custom selector.         <br/> */
        schedule(callback: Function, interval?: number, repeat?: number, delay?: number, key?: string, ...args: any[]): any;
        /** Schedules a callback function that runs only once, with a delay of 0 or larger */
        scheduleOnce(callback: Function, delay?: number, key?: string, ...args: any[]): any;
        /** unschedules a custom callback function. */
        unschedule(callback_fn: Function, ...args: any[]): any;
        /** <p>unschedule all scheduled callback functions: custom callback functions, and the 'update' callback function.<br/> */
        unscheduleAllCallbacks(...args: any[]): any;
        /** Resumes all scheduled selectors and actions.<br/>
         * @deprecated since v3.0, please use resume() instead */
        resumeSchedulerAndActions(...args: any[]): any;
        /** <p>Resumes all scheduled selectors and actions.<br/> */
        resume(...args: any[]): any;
        /** <p>Pauses all scheduled selectors and actions.<br/>
         * @deprecated since v3.0, please use pause instead */
        pauseSchedulerAndActions(...args: any[]): any;
        /** <p>Pauses all scheduled selectors and actions.<br/> */
        pause(...args: any[]): any;
        /** <p>Sets the additional transform.<br/> */
        setAdditionalTransform(additionalTransform: any, ...args: any[]): any;
        /** Returns the matrix that transform parent's space coordinates to the node's (local) space coordinates.<br/> */
        getParentToNodeTransform(...args: any[]): cc.AffineTransform;
        /** @deprecated since v3.0, please use getParentToNodeTransform instead */
        parentToNodeTransform(...args: any[]): any;
        /** Returns the world affine transform matrix. The matrix is in Pixels. */
        getNodeToWorldTransform(...args: any[]): cc.AffineTransform;
        /** @deprecated since v3.0, please use getNodeToWorldTransform instead */
        nodeToWorldTransform(...args: any[]): any;
        /** Returns the inverse world affine transform matrix. The matrix is in Pixels. */
        getWorldToNodeTransform(...args: any[]): cc.AffineTransform;
        /** @deprecated since v3.0, please use getWorldToNodeTransform instead */
        worldToNodeTransform(...args: any[]): any;
        /** Converts a Point to node (local) space coordinates. The result is in Points. */
        convertToNodeSpace(worldPoint: cc.Point, ...args: any[]): cc.Point;
        /** Converts a Point to world space coordinates. The result is in Points. */
        convertToWorldSpace(nodePoint: cc.Point, ...args: any[]): cc.Point;
        /** Converts a Point to node (local) space coordinates. The result is in Points.<br/> */
        convertToNodeSpaceAR(worldPoint: cc.Point, ...args: any[]): cc.Point;
        /** Converts a local Point to world space coordinates.The result is in Points.<br/> */
        convertToWorldSpaceAR(nodePoint: cc.Point, ...args: any[]): cc.Point;
        /** convenience methods which take a cc.Touch instead of cc.Point */
        convertTouchToNodeSpace(touch: cc.Touch, ...args: any[]): cc.Point;
        /** converts a cc.Touch (world coordinates) into a local coordinate. This method is AR (Anchor Relative). */
        convertTouchToNodeSpaceAR(touch: cc.Touch, ...args: any[]): cc.Point;
        /** Update will be called automatically every frame if "scheduleUpdate" is called when the node is "live".<br/> */
        update(dt: number, ...args: any[]): any;
        /** <p> */
        updateTransform(...args: any[]): any;
        /** Returns a component identified by the name given. */
        getComponent(name: string, ...args: any[]): cc.Component;
        /** Adds a component to the node's component container. */
        addComponent(component: cc.Component, ...args: any[]): any;
        /** Removes a component identified by the given name or removes the component object given */
        removeComponent(component: string | cc.Component, ...args: any[]): any;
        /** Removes all components of cc.Node, it called when cc.Node is exiting from stage. */
        removeAllComponents(...args: any[]): any;
        /** Recursive method that visit its children and draw them */
        visit(parent: cc.Node, ...args: any[]): any;
        /** Performs view-matrix transformation based on position, scale, rotation and other attributes. */
        transform(parentCmd: any, recursive?: any, ...args: any[]): any;
        /** <p>Returns the matrix that transform the node's (local) space coordinates into the parent's space coordinates.<br/>
         * @deprecated since v3.0, please use getNodeToParentTransform instead */
        nodeToParentTransform(...args: any[]): cc.AffineTransform;
        /** Returns the matrix that transform the node's (local) space coordinates into the parent's space coordinates.<br/> */
        getNodeToParentTransform(ancestor: any, ...args: any[]): cc.AffineTransform;
        /** Returns null
         * @deprecated since v3.0, no alternative function */
        getCamera(...args: any[]): null;
        /** <p>Returns a grid object that is used when applying effects.<br/>
         * @deprecated since v3.0, no alternative function */
        getGrid(...args: any[]): cc.GridBase;
        /** <p>Changes a grid object that is used when applying effects<br/>
         * @deprecated since v3.0, no alternative function */
        setGrid(grid: cc.GridBase, ...args: any[]): any;
        /** Return the shader program currently used for this node */
        getShaderProgram(...args: any[]): cc.GLProgram;
        /** <p> */
        setShaderProgram(newShaderProgram: cc.GLProgram, ...args: any[]): any;
        /** Returns the state of OpenGL server side.
         * @deprecated since v3.0, no need anymore */
        getGLServerState(...args: any[]): number;
        /** Sets the state of OpenGL server side.
         * @deprecated since v3.0, no need anymore */
        setGLServerState(state: number, ...args: any[]): any;
        /** Returns a "world" axis aligned bounding box of the node. */
        getBoundingBoxToWorld(...args: any[]): cc.Rect;
        /** Returns the opacity of Node */
        getOpacity(...args: any[]): any;
        /** Returns the displayed opacity of Node, */
        getDisplayedOpacity(...args: any[]): any;
        /** Sets the opacity of Node */
        setOpacity(opacity: number, ...args: any[]): any;
        /** Update displayed opacity */
        updateDisplayedOpacity(parentOpacity: number, ...args: any[]): any;
        /** Returns whether node's opacity value affect its child nodes. */
        isCascadeOpacityEnabled(...args: any[]): any;
        /** Enable or disable cascade opacity, if cascade enabled, child nodes' opacity will be the multiplication of parent opacity and its own opacity. */
        setCascadeOpacityEnabled(cascadeOpacityEnabled: any, ...args: any[]): any;
        /** Returns the color of Node */
        getColor(...args: any[]): cc.Color;
        /** Returns the displayed color of Node, */
        getDisplayedColor(...args: any[]): cc.Color;
        /** <p>Sets the color of Node.<br/> */
        setColor(color: cc.Color, ...args: any[]): any;
        /** Update the displayed color of Node */
        updateDisplayedColor(parentColor: cc.Color, ...args: any[]): any;
        /** Returns whether node's color value affect its child nodes. */
        isCascadeColorEnabled(...args: any[]): any;
        /** Enable or disable cascade color, if cascade enabled, child nodes' opacity will be the cascade value of parent color and its own color. */
        setCascadeColorEnabled(cascadeColorEnabled: any, ...args: any[]): any;
        /** Set whether color should be changed with the opacity value, */
        setOpacityModifyRGB(opacityValue: boolean, ...args: any[]): any;
        /** Get whether color should be changed with the opacity value */
        isOpacityModifyRGB(...args: any[]): boolean;
        /** Search the children of the receiving node to perform processing for nodes which share a name. */
        enumerateChildren(name: any, callback?: any, ...args: any[]): any;
        setNodeDirty(...args: any[]): any;
        transformAncestors(...args: any[]): any;
        getNodeToParentAffineTransform(ancestor: any, ...args: any[]): any;
        setGLProgramState(glProgramState: any, ...args: any[]): any;
        getGLProgramState(...args: any[]): any;
        doEnumerateRecursive(node: any, name?: any, callback?: any, ...args: any[]): any;
        doEnumerate(name: any, callback?: any, ...args: any[]): any;
    }
    /** Default Node tag */
    const NODE_TAG_INVALID: number;
    /** XXX: Yes, nodes might have a sort problem once every 15 days if the game runs at 60 FPS and each frame sprites are reordered. */
    const s_globalOrderOfArrival: any;
    namespace Node {
        /** Allocates and initializes a node.
         * @deprecated since v3.0, please use new construction instead. */
        function create(...args: any[]): cc.Node;
        const _stateCallbackType: any;
        const _performStacks: any[];
        const _performing: any;
    }
}
