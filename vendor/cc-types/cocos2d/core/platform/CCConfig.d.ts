// Type declarations for src/cocos2d/core/platform/CCConfig.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** The current version of cocos2d.js being used.<br/> */
    const ENGINE_VERSION: string;
    /** <p> */
    const FIX_ARTIFACTS_BY_STRECHING_TEXEL: number;
    /** Position of the FPS (Default: 0,0 (bottom-left corner))<br/> */
    const DIRECTOR_STATS_POSITION: cc.Point;
    /** <p> */
    const DIRECTOR_FPS_INTERVAL: number;
    /** <p> */
    const COCOSNODE_RENDER_SUBPIXEL: number;
    /** <p> */
    const SPRITEBATCHNODE_RENDER_SUBPIXEL: number;
    /** <p> */
    const OPTIMIZE_BLEND_FUNC_FOR_PREMULTIPLIED_ALPHA: number;
    /** <p> */
    const TEXTURE_ATLAS_USE_TRIANGLE_STRIP: number;
    /** <p> */
    const TEXTURE_ATLAS_USE_VAO: number;
    /** <p>
     * @deprecated This value will be removed in 1.1 and NPOT textures will be loaded by default if the device supports it. */
    const TEXTURE_NPOT_SUPPORT: number;
    /** <p> */
    const RETINA_DISPLAY_FILENAME_SUFFIX: string;
    /** <p> */
    const USE_LA88_LABELS: number;
    /** <p> */
    const SPRITE_DEBUG_DRAW: number;
    /** <p> */
    const SPRITEBATCHNODE_DEBUG_DRAW: number;
    /** <p> */
    const LABELBMFONT_DEBUG_DRAW: number;
    /** <p> */
    const LABELATLAS_DEBUG_DRAW: number;
    /** Default engine */
    const DEFAULT_ENGINE: string;
    /** <p> */
    const ENABLE_STACKABLE_ACTIONS: any;
    /** <p> */
    const ENABLE_GL_STATE_CACHE: number;
    const DRAWNODE_TOTAL_VERTICES: any;
}
