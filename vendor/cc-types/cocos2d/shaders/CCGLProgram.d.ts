// Type declarations for src/cocos2d/shaders/CCGLProgram.js
// Derived from the cocos2d.js API documentation and JSDoc in the engine source.

declare namespace cc {
    /** Class that implements a WebGL program */
    class GLProgram {
        constructor(...args: any[]);
    }
    interface GLProgram extends cc.Class {
        /** Create a cc.GLProgram object */
        ctor(...args: any[]): any;
        /** destroy program */
        destroyProgram(...args: any[]): any;
        /** Initializes the cc.GLProgram with a vertex and fragment with string */
        initWithVertexShaderByteArray(vertShaderStr: string, fragShaderStr?: string, ...args: any[]): boolean;
        /** Initializes the cc.GLProgram with a vertex and fragment with string */
        initWithString(vertShaderStr: string, fragShaderStr?: string, ...args: any[]): boolean;
        /** Initializes the CCGLProgram with a vertex and fragment with contents of filenames */
        initWithVertexShaderFilename(vShaderFilename: string, fShaderFileName?: string, ...args: any[]): boolean;
        /** Initializes the CCGLProgram with a vertex and fragment with contents of filenames */
        init(vShaderFilename: string, fShaderFileName?: string, ...args: any[]): boolean;
        /** It will add a new attribute to the shader */
        addAttribute(attributeName: string, index?: number, ...args: any[]): any;
        /** links the glProgram */
        link(...args: any[]): boolean;
        /** it will call glUseProgram() */
        use(...args: any[]): any;
        /** It will create 4 uniforms: */
        updateUniforms(...args: any[]): any;
        /** calls retrieves the named uniform location for this shader program. */
        getUniformLocationForName(name: string, ...args: any[]): number;
        /** get uniform MVP matrix */
        getUniformMVPMatrix(...args: any[]): WebGLUniformLocation;
        /** get uniform sampler */
        getUniformSampler(...args: any[]): WebGLUniformLocation;
        /** calls glUniform1i only if the values are different than the previous call for this same shader program. */
        setUniformLocationWith1i(location: WebGLUniformLocation | string, i1?: number, ...args: any[]): any;
        /** calls glUniform2i only if the values are different than the previous call for this same shader program. */
        setUniformLocationWith2i(location: WebGLUniformLocation | string, i1?: number, i2?: number, ...args: any[]): any;
        /** calls glUniform3i only if the values are different than the previous call for this same shader program. */
        setUniformLocationWith3i(location: WebGLUniformLocation | string, i1?: number, i2?: number, i3?: number, ...args: any[]): any;
        /** calls glUniform4i only if the values are different than the previous call for this same shader program. */
        setUniformLocationWith4i(location: WebGLUniformLocation | string, i1?: number, i2?: number, i3?: number, i4?: number, ...args: any[]): any;
        /** calls glUniform2iv */
        setUniformLocationWith2iv(location: WebGLUniformLocation | string, intArray?: any, numberOfArrays?: number, ...args: any[]): any;
        /** calls glUniform3iv */
        setUniformLocationWith3iv(location: WebGLUniformLocation | string, intArray?: any, ...args: any[]): any;
        /** calls glUniform4iv */
        setUniformLocationWith4iv(location: WebGLUniformLocation | string, intArray?: any, ...args: any[]): any;
        /** calls glUniform1i only if the values are different than the previous call for this same shader program. */
        setUniformLocationI32(location: WebGLUniformLocation | string, i1?: number, ...args: any[]): any;
        /** calls glUniform1f only if the values are different than the previous call for this same shader program. */
        setUniformLocationWith1f(location: WebGLUniformLocation | string, f1?: number, ...args: any[]): any;
        /** calls glUniform2f only if the values are different than the previous call for this same shader program. */
        setUniformLocationWith2f(location: WebGLUniformLocation | string, f1?: number, f2?: number, ...args: any[]): any;
        /** calls glUniform3f only if the values are different than the previous call for this same shader program. */
        setUniformLocationWith3f(location: WebGLUniformLocation | string, f1?: number, f2?: number, f3?: number, ...args: any[]): any;
        /** calls glUniform4f only if the values are different than the previous call for this same shader program. */
        setUniformLocationWith4f(location: WebGLUniformLocation | string, f1?: number, f2?: number, f3?: number, f4?: number, ...args: any[]): any;
        /** calls glUniform2fv */
        setUniformLocationWith2fv(location: WebGLUniformLocation | string, floatArray?: Float32Array, ...args: any[]): any;
        /** calls glUniform3fv */
        setUniformLocationWith3fv(location: WebGLUniformLocation | string, floatArray?: Float32Array, ...args: any[]): any;
        /** calls glUniform4fv */
        setUniformLocationWith4fv(location: WebGLUniformLocation | string, floatArray?: Float32Array, ...args: any[]): any;
        /** calls glUniformMatrix2fv */
        setUniformLocationWithMatrix2fv(location: WebGLUniformLocation | string, matrixArray?: Float32Array, ...args: any[]): any;
        /** calls glUniformMatrix3fv */
        setUniformLocationWithMatrix3fv(location: WebGLUniformLocation | string, matrixArray?: Float32Array, ...args: any[]): any;
        /** calls glUniformMatrix4fv */
        setUniformLocationWithMatrix4fv(location: WebGLUniformLocation | string, matrixArray?: Float32Array, ...args: any[]): any;
        /** will update the builtin uniforms if they are different than the previous call for this same shader program. */
        setUniformsForBuiltins(...args: any[]): any;
        /** will update the MVP matrix on the MVP uniform if it is different than the previous call for this same shader program. */
        setUniformForModelViewProjectionMatrix(...args: any[]): any;
        /** returns the vertexShader error log */
        vertexShaderLog(...args: any[]): string;
        /** returns the vertexShader error log */
        getVertexShaderLog(...args: any[]): string;
        /** returns the fragmentShader error log */
        getFragmentShaderLog(...args: any[]): string;
        /** returns the fragmentShader error log */
        fragmentShaderLog(...args: any[]): string;
        /** returns the program error log */
        programLog(...args: any[]): string;
        /** returns the program error log */
        getProgramLog(...args: any[]): string;
        /** reload all shaders, this function is designed for android  <br/> */
        reset(...args: any[]): any;
        /** get WebGLProgram object */
        getProgram(...args: any[]): WebGLProgram;
        setUniformLocationF32(...args: any[]): any;
        setUniformForModelViewProjectionMatrixWithMat4(swapMat4: any, ...args: any[]): any;
        setUniformForModelViewAndProjectionMatrixWithMat4(...args: any[]): any;
    }
    /** <p> */
    function setProgram(node: cc.Node, program?: cc.GLProgram, ...args: any[]): any;
    namespace GLProgram {
        /** Create a cc.GLProgram object
         * @deprecated since v3.0, please use new cc.GLProgram(vShaderFileName, fShaderFileName) instead */
        function create(vShaderFileName: string, fShaderFileName?: string, ...args: any[]): cc.GLProgram;
        function _isHighpSupported(...args: any[]): any;
    }
}
