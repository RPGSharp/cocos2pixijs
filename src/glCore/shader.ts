/**
 * PIXI.glCore.shader 工具集（对照 pixi.js 1158-1656 行）
 *
 * compileProgram/extractAttributes/extractUniforms/generateUniformAccessObject/
 * setPrecision/mapType/mapSize/defaultValue。
 *
 * 关键语义：uniforms 访问对象的 setter 为 defineProperty，赋值即时 gl.uniformXXX 上传
 * （pixi-tilemap/pixi-picture 依赖此行为）。原版用 new Function 生成，此处用闭包等价实现
 * （避免 CSP 限制，行为一致）。
 */

/** GLSL 类型 → 分量数 */
const GLSL_TO_SIZE: Record<string, number> = {
  float: 1,
  vec2: 2,
  vec3: 3,
  vec4: 4,
  int: 1,
  ivec2: 2,
  ivec3: 3,
  ivec4: 4,
  bool: 1,
  bvec2: 2,
  bvec3: 3,
  bvec4: 4,
  mat2: 4,
  mat3: 9,
  mat4: 16,
  sampler2D: 1,
}

/** GL 常量名 → GLSL 类型名 */
const GL_TO_GLSL_TYPES: Record<string, string> = {
  FLOAT: 'float',
  FLOAT_VEC2: 'vec2',
  FLOAT_VEC3: 'vec3',
  FLOAT_VEC4: 'vec4',
  INT: 'int',
  INT_VEC2: 'ivec2',
  INT_VEC3: 'ivec3',
  INT_VEC4: 'ivec4',
  BOOL: 'bool',
  BOOL_VEC2: 'bvec2',
  BOOL_VEC3: 'bvec3',
  BOOL_VEC4: 'bvec4',
  FLOAT_MAT2: 'mat2',
  FLOAT_MAT3: 'mat3',
  FLOAT_MAT4: 'mat4',
  SAMPLER_2D: 'sampler2D',
}

let GL_TABLE: Record<number, string> | null = null

/** GL 类型常量 → GLSL 类型名 */
export function mapType(gl: WebGLRenderingContext, type: number): string {
  if (!GL_TABLE) {
    const typeNames = Object.keys(GL_TO_GLSL_TYPES)

    GL_TABLE = {}

    for (let i = 0; i < typeNames.length; ++i) {
      const tn = typeNames[i]

      GL_TABLE[(gl as unknown as Record<string, number>)[tn]] = GL_TO_GLSL_TYPES[tn]
    }
  }

  return GL_TABLE[type]
}

/** GLSL 类型 → 分量数 */
export function mapSize(type: string): number {
  return GLSL_TO_SIZE[type]
}

function booleanArray(size: number): boolean[] {
  const array = new Array(size)

  for (let i = 0; i < array.length; i++) {
    array[i] = false
  }

  return array
}

/** uniform 默认值（按类型/数组大小） */
export function defaultValue(type: string, size: number): unknown {
  switch (type) {
    case 'float':
      return 0
    case 'vec2':
      return new Float32Array(2 * size)
    case 'vec3':
      return new Float32Array(3 * size)
    case 'vec4':
      return new Float32Array(4 * size)
    case 'int':
    case 'sampler2D':
      return 0
    case 'ivec2':
      return new Int32Array(2 * size)
    case 'ivec3':
      return new Int32Array(3 * size)
    case 'ivec4':
      return new Int32Array(4 * size)
    case 'bool':
      return false
    case 'bvec2':
      return booleanArray(2 * size)
    case 'bvec3':
      return booleanArray(3 * size)
    case 'bvec4':
      return booleanArray(4 * size)
    case 'mat2':
      return new Float32Array([1, 0, 0, 1])
    case 'mat3':
      return new Float32Array([1, 0, 0, 0, 1, 0, 0, 0, 1])
    case 'mat4':
      return new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1])
    default:
      return null
  }
}

/** 设置 shader 精度（已有 precision 声明则不处理） */
export function setPrecision(src: string, precision: string): string {
  if (src.substring(0, 9) !== 'precision') {
    return 'precision ' + precision + ' float;\n' + src
  }

  return src
}

function compileShader(gl: WebGLRenderingContext, type: number, src: string): WebGLShader | null {
  const shader = gl.createShader(type)!

  gl.shaderSource(shader, src)
  gl.compileShader(shader)

  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.log(gl.getShaderInfoLog(shader))

    return null
  }

  return shader
}

/** 编译链接 program（可选属性位置绑定） */
export function compileProgram(
  gl: WebGLRenderingContext,
  vertexSrc: string,
  fragmentSrc: string,
  attributeLocations?: Record<string, number>,
): WebGLProgram | null {
  const glVertShader = compileShader(gl, gl.VERTEX_SHADER, vertexSrc)
  const glFragShader = compileShader(gl, gl.FRAGMENT_SHADER, fragmentSrc)

  const program = gl.createProgram()!

  gl.attachShader(program, glVertShader!)
  gl.attachShader(program, glFragShader!)

  // 手动绑定属性位置（而非让 WebGL 决定）
  if (attributeLocations) {
    for (const i in attributeLocations) {
      gl.bindAttribLocation(program, attributeLocations[i], i)
    }
  }

  gl.linkProgram(program)

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error('Pixi.js Error: Could not initialize shader.')
    console.error('gl.VALIDATE_STATUS', gl.getProgramParameter(program, gl.VALIDATE_STATUS))
    console.error('gl.getError()', gl.getError())

    if (gl.getProgramInfoLog(program) !== '') {
      console.warn('Pixi.js Warning: gl.getProgramInfoLog()', gl.getProgramInfoLog(program))
    }

    gl.deleteProgram(program)

    return null
  }

  gl.deleteShader(glVertShader!)
  gl.deleteShader(glFragShader!)

  return program
}

/** 属性记录 */
export interface ShaderAttribute {
  type: string
  size: number
  location: number
  pointer(type?: number, normalized?: boolean, stride?: number, start?: number): void
}

/** 提取活跃属性 */
export function extractAttributes(gl: WebGLRenderingContext, program: WebGLProgram): Record<string, ShaderAttribute> {
  const attributes: Record<string, ShaderAttribute> = {}

  const totalAttributes = gl.getProgramParameter(program, gl.ACTIVE_ATTRIBUTES) as number

  for (let i = 0; i < totalAttributes; i++) {
    const attribData = gl.getActiveAttrib(program, i)!
    const type = mapType(gl, attribData.type)

    attributes[attribData.name] = {
      type,
      size: mapSize(type),
      location: gl.getAttribLocation(program, attribData.name),
      pointer(type?: number, normalized?: boolean, stride?: number, start?: number): void {
        gl.vertexAttribPointer(this.location, this.size, type || gl.FLOAT, normalized || false, stride || 0, start || 0)
      },
    }
  }

  return attributes
}

/** uniform 数据记录 */
export interface UniformData {
  type: string
  size: number
  location: WebGLUniformLocation | null
  value: unknown
}

/** 提取活跃 uniform（数组名去除 [0] 后缀） */
export function extractUniforms(gl: WebGLRenderingContext, program: WebGLProgram): Record<string, UniformData> {
  const uniforms: Record<string, UniformData> = {}

  const totalUniforms = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS) as number

  for (let i = 0; i < totalUniforms; i++) {
    const uniformData = gl.getActiveUniform(program, i)!
    const name = uniformData.name.replace(/\[.*?\]/, '')
    const type = mapType(gl, uniformData.type)

    uniforms[name] = {
      type,
      size: uniformData.size,
      location: gl.getUniformLocation(program, name),
      value: defaultValue(type, uniformData.size),
    }
  }

  return uniforms
}

/** 单值 setter：gl 方法名与参数展开 */
const GLSL_TO_SINGLE_SETTERS: Record<string, (gl: WebGLRenderingContext, location: WebGLUniformLocation | null, value: any) => void> = {
  float: (gl, l, v) => gl.uniform1f(l, v),
  vec2: (gl, l, v) => gl.uniform2f(l, v[0], v[1]),
  vec3: (gl, l, v) => gl.uniform3f(l, v[0], v[1], v[2]),
  vec4: (gl, l, v) => gl.uniform4f(l, v[0], v[1], v[2], v[3]),
  int: (gl, l, v) => gl.uniform1i(l, v),
  ivec2: (gl, l, v) => gl.uniform2i(l, v[0], v[1]),
  ivec3: (gl, l, v) => gl.uniform3i(l, v[0], v[1], v[2]),
  ivec4: (gl, l, v) => gl.uniform4i(l, v[0], v[1], v[2], v[3]),
  bool: (gl, l, v) => gl.uniform1i(l, v ? 1 : 0),
  bvec2: (gl, l, v) => gl.uniform2i(l, v[0], v[1]),
  bvec3: (gl, l, v) => gl.uniform3i(l, v[0], v[1], v[2]),
  bvec4: (gl, l, v) => gl.uniform4i(l, v[0], v[1], v[2], v[3]),
  mat2: (gl, l, v) => gl.uniformMatrix2fv(l, false, v),
  mat3: (gl, l, v) => gl.uniformMatrix3fv(l, false, v),
  mat4: (gl, l, v) => gl.uniformMatrix4fv(l, false, v),
  sampler2D: (gl, l, v) => gl.uniform1i(l, v),
}

/** 数组 setter */
const GLSL_TO_ARRAY_SETTERS: Record<string, (gl: WebGLRenderingContext, location: WebGLUniformLocation | null, value: any) => void> = {
  float: (gl, l, v) => gl.uniform1fv(l, v),
  vec2: (gl, l, v) => gl.uniform2fv(l, v),
  vec3: (gl, l, v) => gl.uniform3fv(l, v),
  vec4: (gl, l, v) => gl.uniform4fv(l, v),
  int: (gl, l, v) => gl.uniform1iv(l, v),
  ivec2: (gl, l, v) => gl.uniform2iv(l, v),
  ivec3: (gl, l, v) => gl.uniform3iv(l, v),
  ivec4: (gl, l, v) => gl.uniform4iv(l, v),
  bool: (gl, l, v) => gl.uniform1iv(l, v),
  bvec2: (gl, l, v) => gl.uniform2iv(l, v),
  bvec3: (gl, l, v) => gl.uniform3iv(l, v),
  bvec4: (gl, l, v) => gl.uniform4iv(l, v),
  sampler2D: (gl, l, v) => gl.uniform1iv(l, v),
}

/** uniform 访问对象（含 data/gl 与结构体分组） */
export interface UniformAccessObject {
  data: Record<string, UniformData>
  gl: WebGLRenderingContext
  [key: string]: unknown
}

function getUniformGroup(nameTokens: string[], uniform: UniformAccessObject): UniformAccessObject {
  let cur = uniform

  for (let i = 0; i < nameTokens.length - 1; i++) {
    const o = (cur[nameTokens[i]] as UniformAccessObject) || ({ data: {} } as UniformAccessObject)

    cur[nameTokens[i]] = o
    cur = o
  }

  return cur
}

/**
 * 生成 uniform 访问对象：setter 赋值即时上传 GL（原版 new Function 的闭包等价实现）
 */
export function generateUniformAccessObject(gl: WebGLRenderingContext, uniformData: Record<string, UniformData>): UniformAccessObject {
  const uniforms: UniformAccessObject = { data: {}, gl }

  const uniformKeys = Object.keys(uniformData)

  for (let i = 0; i < uniformKeys.length; i++) {
    const fullName = uniformKeys[i]

    const nameTokens = fullName.split('.')
    const name = nameTokens[nameTokens.length - 1]

    const uniformGroup = getUniformGroup(nameTokens, uniforms)

    const uniform = uniformData[fullName]

    uniformGroup.data[name] = uniform
    uniformGroup.gl = gl

    const setter = uniform.size === 1 ? GLSL_TO_SINGLE_SETTERS[uniform.type] : GLSL_TO_ARRAY_SETTERS[uniform.type]

    Object.defineProperty(uniformGroup, name, {
      enumerable: true,
      configurable: true,
      get(this: UniformAccessObject): unknown {
        return this.data[name].value
      },
      set(this: UniformAccessObject, value: unknown) {
        this.data[name].value = value
        const location = this.data[name].location

        if (setter) {
          setter(this.gl, location, value)
        }
      },
    })
  }

  return uniforms
}