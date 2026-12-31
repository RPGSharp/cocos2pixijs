// Type declarations for src/external/gaf/Library/GAFTags.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace gaf {
    function ReadSingleTag(...args: any[]): any;
    function ReadTags(...args: any[]): any;
    function Tag(...args: any[]): any;
    const Tags: any;
    namespace Tag {
        function base(...args: any[]): any;
        function _readActionArguments(...args: any[]): any;
        function _readFilter(...args: any[]): any;
        namespace base {
            function parse(...args: any[]): any;
            function doParse(...args: any[]): any;
        }
        namespace DefineAtlas {
            function doParse(...args: any[]): any;
            const tagName: any;
        }
        namespace DefineAnimationMasks {
            function doParse(...args: any[]): any;
            const tagName: any;
        }
        namespace DefineAnimationObjects {
            function doParse(...args: any[]): any;
            const tagName: any;
        }
        namespace DefineAnimationFrames {
            function doParse(...args: any[]): any;
            const tagName: any;
        }
        namespace DefineNamedParts {
            function doParse(...args: any[]): any;
            const tagName: any;
        }
        namespace DefineSequences {
            function doParse(...args: any[]): any;
            const tagName: any;
        }
        namespace DefineTextFields {
            function doParse(...args: any[]): any;
            const tagName: any;
        }
        namespace DefineAtlas2 {
            function doParse(...args: any[]): any;
            const tagName: any;
        }
        namespace DefineStage {
            function doParse(...args: any[]): any;
            const tagName: any;
        }
        namespace DefineAnimationObjects2 {
            function doParse(...args: any[]): any;
            const tagName: any;
        }
        namespace DefineAnimationMasks2 {
            function doParse(...args: any[]): any;
            const tagName: any;
        }
        namespace DefineAnimationFrames2 {
            function doParse(...args: any[]): any;
            const tagName: any;
        }
        namespace DefineTimeline {
            function doParse(...args: any[]): any;
            const tagName: any;
        }
        namespace End {
            const tagName: any;
        }
    }
}
