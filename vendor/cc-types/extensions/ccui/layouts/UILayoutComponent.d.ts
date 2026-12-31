// Type declarations for src/extensions/ccui/layouts/UILayoutComponent.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccui {
    class LayoutComponent {
        constructor(...args: any[]);
    }
    interface LayoutComponent extends cc.Component {
        ctor(...args: any[]): any;
        init(...args: any[]): any;
        getPercentContentSize(...args: any[]): any;
        setPercentContentSize(percent: any, ...args: any[]): any;
        setUsingPercentContentSize(isUsed: any, ...args: any[]): any;
        SetActiveEnable(enable: any, ...args: any[]): any;
        getUsingPercentContentSize(...args: any[]): any;
        getAnchorPosition(...args: any[]): any;
        setAnchorPosition(point: any, y?: any, ...args: any[]): any;
        getPosition(...args: any[]): any;
        setPosition(position: any, y?: any, ...args: any[]): any;
        isPositionPercentXEnabled(...args: any[]): any;
        setPositionPercentXEnabled(isUsed: any, ...args: any[]): any;
        getPositionPercentX(...args: any[]): any;
        setPositionPercentX(percentMargin: any, ...args: any[]): any;
        isPositionPercentYEnabled(...args: any[]): any;
        setPositionPercentYEnabled(isUsed: any, ...args: any[]): any;
        getPositionPercentY(...args: any[]): any;
        setPositionPercentY(percentMargin: any, ...args: any[]): any;
        getHorizontalEdge(...args: any[]): any;
        setHorizontalEdge(hEdge: any, ...args: any[]): any;
        getVerticalEdge(...args: any[]): any;
        setVerticalEdge(vEdge: any, ...args: any[]): any;
        getLeftMargin(...args: any[]): any;
        setLeftMargin(margin: any, ...args: any[]): any;
        getRightMargin(...args: any[]): any;
        setRightMargin(margin: any, ...args: any[]): any;
        getTopMargin(...args: any[]): any;
        setTopMargin(margin: any, ...args: any[]): any;
        getBottomMargin(...args: any[]): any;
        setBottomMargin(margin: any, ...args: any[]): any;
        getSize(...args: any[]): any;
        setSize(size: any, ...args: any[]): any;
        isPercentWidthEnabled(...args: any[]): any;
        setPercentWidthEnabled(isUsed: any, ...args: any[]): any;
        getSizeWidth(...args: any[]): any;
        setSizeWidth(width: any, ...args: any[]): any;
        getPercentWidth(...args: any[]): any;
        setPercentWidth(percentWidth: any, ...args: any[]): any;
        isPercentHeightEnabled(...args: any[]): any;
        setPercentHeightEnabled(isUsed: any, ...args: any[]): any;
        getSizeHeight(...args: any[]): any;
        setSizeHeight(height: any, ...args: any[]): any;
        getPercentHeight(...args: any[]): any;
        setPercentHeight(percentHeight: any, ...args: any[]): any;
        isStretchWidthEnabled(...args: any[]): any;
        setStretchWidthEnabled(isUsed: any, ...args: any[]): any;
        isStretchHeightEnabled(...args: any[]): any;
        setStretchHeightEnabled(isUsed: any, ...args: any[]): any;
        setPercentOnlyEnabled(enable: any, ...args: any[]): any;
        setActiveEnabled(enable: any, ...args: any[]): any;
        refreshLayout(...args: any[]): any;
    }
    /** ************************************************************************* */
    const LayoutComponent_ReferencePoint: any;
    const LayoutComponent_PositionType: any;
    const LayoutComponent_SizeType: any;
    namespace LayoutComponent {
        function bindLayoutComponent(...args: any[]): any;
        const horizontalEdge: any;
        const verticalEdge: any;
        const NAME: any;
    }
}
