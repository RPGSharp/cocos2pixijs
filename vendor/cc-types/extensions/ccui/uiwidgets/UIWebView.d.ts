// Type declarations for src/extensions/ccui/uiwidgets/UIWebView.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace ccui {
    class WebView {
        constructor(...args: any[]);
    }
    interface WebView extends ccui.Widget {
        /** The url to be shown in the web view */
        path: string;
        /** Load an URL */
        loadURL(url: string, ...args: any[]): any;
        /** Stop loading */
        stopLoading(...args: any[]): any;
        /** Reload the WebView */
        reload(...args: any[]): any;
        /** Determine whether to go back */
        canGoBack(...args: any[]): any;
        /** Determine whether to go forward */
        canGoForward(...args: any[]): any;
        /** go back */
        goBack(...args: any[]): any;
        /** go forward */
        goForward(...args: any[]): any;
        /** In the webview execution within a period of js string */
        evaluateJS(str: string, ...args: any[]): any;
        /** Limited scale */
        setScalesPageToFit(...args: any[]): any;
        /** The binding event */
        setEventListener(event: any, callback?: Function, ...args: any[]): any;
        /** Delete events */
        removeEventListener(event: any, ...args: any[]): any;
        /** Set the contentSize */
        setContentSize(w?: any, h?: any, ...args: any[]): any;
        /** remove node */
        cleanup(...args: any[]): any;
        ctor(...args: any[]): any;
        visit(...args: any[]): any;
        setJavascriptInterfaceScheme(scheme: any, ...args: any[]): any;
        loadData(data: any, MIMEType?: any, encoding?: any, baseURL?: any, ...args: any[]): any;
        loadHTMLString(_string: any, baseURL?: any, ...args: any[]): any;
    }
    namespace WebView {
        function RenderCmd(...args: any[]): any;
        /** The WebView support list of events */
        const EventType: any;
    }
}
