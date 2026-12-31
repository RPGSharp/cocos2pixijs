// Type declarations for src/extensions/ccui/uiwidgets/scroll-widget/UIPageViewIndicator.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccui {
    /** The PageViewIndicator control of Cocos UI <br/> */
    class PageViewIndicator {
        constructor(...args: any[]);
    }
    interface PageViewIndicator {
        /** Space between index nodes in PageViewIndicator */
        spaceBetweenIndexNodes: number;
        /** Allocates and initializes a PageViewIndicator. */
        ctor(...args: any[]): any;
        /** Sets direction of indicator */
        setDirection(direction: any, ...args: any[]): any;
        /** resets indicator with new page count. */
        reset(numberOfTotalPages: any, ...args: any[]): any;
        /** Indicates node by index */
        indicate(index: any, ...args: any[]): any;
        /** Sets space between index nodes. */
        setSpaceBetweenIndexNodes(spaceBetweenIndexNodes: any, ...args: any[]): any;
        /** Gets space between index nodes. */
        getSpaceBetweenIndexNodes(...args: any[]): any;
        /** Sets color of selected index node */
        setSelectedIndexColor(color: cc.Color, ...args: any[]): any;
        /** Gets color of selected index node */
        getSelectedIndexColor(...args: any[]): cc.Color;
        /** Sets color of index nodes */
        setIndexNodesColor(indexNodesColor: cc.Color, ...args: any[]): any;
        /** Gets color of index nodes */
        getIndexNodesColor(...args: any[]): cc.Color;
        /** Sets scale of index nodes */
        setIndexNodesScale(indexNodesScale: number, ...args: any[]): any;
        /** Gets scale of index nodes */
        getIndexNodesScale(...args: any[]): number;
        /** Sets texture of index nodes */
        setIndexNodesTexture(texName: string, texType?: any, ...args: any[]): any;
        /** Removes all index nodes. */
        clear(...args: any[]): any;
    }
    namespace PageViewIndicator {
        const SPACE_BETWEEN_INDEX_NODES_DEFAULT: any;
        const CIRCLE_IMAGE_KEY: any;
        const CIRCLE_IMAGE: any;
    }
}
