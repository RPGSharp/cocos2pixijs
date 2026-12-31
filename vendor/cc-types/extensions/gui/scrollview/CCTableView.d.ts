// Type declarations for src/extensions/gui/scrollview/CCTableView.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** Abstract class for SWTableView cell node */
    class TableViewCell {
        constructor(...args: any[]);
    }
    interface TableViewCell extends cc.Node {
        /** The index used internally by SWTableView and its subclasses */
        objectId: number;
        /** The index used internally by SWTableView and its subclasses */
        getIdx(...args: any[]): any;
        /** Cleans up any resources linked to this cell and resets <code>idx</code> property. */
        reset(...args: any[]): any;
        setIdx(idx: any, ...args: any[]): any;
        setObjectID(idx: any, ...args: any[]): any;
        getObjectID(...args: any[]): any;
    }
    /** Sole purpose of this delegate is to single touch event in this version. */
    class TableViewDelegate {
        constructor(...args: any[]);
    }
    interface TableViewDelegate {
        /** Delegate to respond touch event */
        tableCellTouched(table: cc.TableView, cell?: cc.TableViewCell, ...args: any[]): any;
        /** Delegate to respond a table cell press event. */
        tableCellHighlight(table: cc.TableView, cell?: cc.TableViewCell, ...args: any[]): any;
        /** Delegate to respond a table cell release event */
        tableCellUnhighlight(table: cc.TableView, cell?: cc.TableViewCell, ...args: any[]): any;
        /** <p> */
        tableCellWillRecycle(table: any, cell?: any, ...args: any[]): any;
    }
    /** Data source that governs table backend data. */
    class TableViewDataSource {
        constructor(...args: any[]);
    }
    interface TableViewDataSource {
        /** cell size for a given index */
        tableCellSizeForIndex(table: cc.TableView, idx?: number, ...args: any[]): cc.Size;
        /** cell height for a given table. */
        cellSizeForTable(table: cc.TableView, ...args: any[]): cc.Size;
        /** a cell instance at a given index */
        tableCellAtIndex(table: cc.TableView, idx?: any, ...args: any[]): cc.TableView;
        /** Returns number of cells in a given table view. */
        numberOfCellsInTableView(table: cc.TableView, ...args: any[]): number;
    }
    /** UITableView counterpart for cocos2d for iphone. */
    class TableView {
        constructor(...args: any[]);
    }
    interface TableView extends cc.ScrollView {
        /** The data source of the table view */
        dataSource: cc.TableViewDataSource;
        /** The event delegate of the table view */
        delegate: any;
        /** The index to determine how cell is ordered and filled in the view */
        verticalFillOrder: number;
        objectId: any;
        /** The */
        ctor(...args: any[]): any;
        /** data source */
        getDataSource(...args: any[]): any;
        /** delegate */
        getDelegate(...args: any[]): any;
        /** determines how cell is ordered and filled in the view. */
        setVerticalFillOrder(fillOrder: any, ...args: any[]): any;
        /** Updates the content of the cell at a given index. */
        updateCellAtIndex(idx: any, ...args: any[]): any;
        /** Inserts a new cell at a given index */
        insertCellAtIndex(idx: any, ...args: any[]): any;
        /** Removes a cell at a given index */
        removeCellAtIndex(idx: any, ...args: any[]): any;
        /** reloads data from data source.  the view will be refreshed. */
        reloadData(...args: any[]): any;
        /** Dequeues a free cell if available. nil if not. */
        dequeueCell(...args: any[]): cc.TableViewCell;
        /** Returns an existing cell at a given index. Returns nil if a cell is nonexistent at the moment of query. */
        cellAtIndex(idx: any, ...args: any[]): cc.TableViewCell;
        setDataSource(source: any, ...args: any[]): any;
        setDelegate(delegate: any, ...args: any[]): any;
        getVerticalFillOrder(...args: any[]): any;
        initWithViewSize(size?: any, container?: any, ...args: any[]): any;
        scrollViewDidScroll(view: any, ...args: any[]): any;
        scrollViewDidZoom(view: any, ...args: any[]): any;
        onTouchEnded(touch: any, event?: any, ...args: any[]): any;
        onTouchBegan(touch: any, event?: any, ...args: any[]): any;
        onTouchMoved(touch: any, event?: any, ...args: any[]): any;
        onTouchCancelled(touch: any, event?: any, ...args: any[]): any;
    }
    /** The constant value of the fill style from top to bottom for cc.TableView */
    const TABLEVIEW_FILL_TOPDOWN: any;
    /** The constant value of the fill style from bottom to top for cc.TableView */
    const TABLEVIEW_FILL_BOTTOMUP: any;
    namespace TableView {
        /** An initialized table view object */
        function create(dataSource: cc.TableViewDataSource, size?: cc.Size, container?: cc.Node, ...args: any[]): cc.TableView;
    }
}
