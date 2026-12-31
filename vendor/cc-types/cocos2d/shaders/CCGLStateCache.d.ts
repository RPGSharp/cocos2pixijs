// Type declarations for src/cocos2d/shaders/CCGLStateCache.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** Invalidates the GL state cache.<br/> */
    function glInvalidateStateCache(...args: any[]): any;
    /** Uses the GL program in case program is different than the current one.<br/> */
    function glUseProgram(program: WebGLProgram, ...args: any[]): any;
    /** Deletes the GL program. If it is the one that is being used, it invalidates it.<br/> */
    function glDeleteProgram(program: WebGLProgram, ...args: any[]): any;
    function setBlending(sfactor: number, dfactor?: number, ...args: any[]): any;
    /** Uses a blending function in case it not already used.<br/> */
    function glBlendFunc(sfactor: number, dfactor?: number, ...args: any[]): any;
    function glBlendFuncForParticle(sfactor: number, dfactor?: number, ...args: any[]): any;
    /** Resets the blending mode back to the cached state in case you used glBlendFuncSeparate() or glBlendEquation().<br/> */
    function glBlendResetToCache(...args: any[]): any;
    /** sets the projection matrix as dirty */
    function setProjectionMatrixDirty(...args: any[]): any;
    /** If the texture is not already bound, it binds it.<br/> */
    function glBindTexture2D(textureId: cc.Texture2D, ...args: any[]): any;
    /** If the texture is not already bound to a given unit, it binds it.<br/> */
    function glBindTexture2DN(textureUnit: number, textureId?: cc.Texture2D, ...args: any[]): any;
    /** It will delete a given texture. If the texture was bound, it will invalidate the cached. <br/> */
    function glDeleteTexture(textureId: WebGLTexture, ...args: any[]): any;
    /** It will delete a given texture. If the texture was bound, it will invalidate the cached for the given texture unit.<br/> */
    function glDeleteTextureN(textureUnit: number, textureId?: WebGLTexture, ...args: any[]): any;
    /** If the vertex array is not already bound, it binds it.<br/> */
    function glBindVAO(vaoId: number, ...args: any[]): any;
    /** It will enable / disable the server side GL states.<br/> */
    function glEnable(flags: number, ...args: any[]): any;
    /** ************************************************************************* */
    const _currentProjectionMatrix: any;
    const MAX_ACTIVETEXTURE: any;
    const _currentShaderProgram: any;
    const _currentBoundTexture: any[];
    const _blendingSource: any;
    const _blendingDest: any;
    const _GLServerState: any;
    const _uVAO: any;
}
