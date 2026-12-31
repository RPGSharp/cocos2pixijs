import { describe, expect, test } from 'bun:test'
import { GLBuffer } from '../../src/glCore/GLBuffer'
import { GLShader } from '../../src/glCore/GLShader'
import { VertexArrayObject } from '../../src/glCore/VertexArrayObject'
import { Quad } from '../../src/quad/Quad'
import { Shader } from '../../src/shader/Shader'
import { Rectangle } from '../../src/geometry/Rectangle'

/** 构造 mock WebGL 上下文（记录调用） */
function mockGl() {
  const calls: Record<string, unknown[][]> = {}
  const record = (name: string) => (...args: unknown[]) => {
    ;(calls[name] = calls[name] || []).push(args)
  }

  const gl: Record<string, unknown> = {
    ARRAY_BUFFER: 0x8892,
    ELEMENT_ARRAY_BUFFER: 0x8893,
    STATIC_DRAW: 0x88e4,
    STREAM_DRAW: 0x88e0,
    FLOAT: 0x1406,
    UNSIGNED_SHORT: 0x1403,
    UNSIGNED_BYTE: 0x1401,
    VERTEX_SHADER: 0x8b31,
    FRAGMENT_SHADER: 0x8b30,
    COMPILE_STATUS: 0x8b81,
    LINK_STATUS: 0x8b82,
    ACTIVE_ATTRIBUTES: 0x8b89,
    ACTIVE_UNIFORMS: 0x8b86,
    FLOAT_VEC2: 0x8b50,
    FLOAT_VEC4: 0x8b52,
    FLOAT_MAT3: 0x8b5b,
    SAMPLER_2D: 0x8b5e,
    INT: 0x1404,
    TRIANGLES: 0x0004,
    MAX_VERTEX_ATTRIBS: 0x8869,
    TEXTURE_2D: 0x0de1,
    RGBA: 0x1907,
    calls,
    createBuffer: () => ({}),
    createTexture: () => ({}),
    createFramebuffer: () => ({}),
    createShader: () => ({}),
    createProgram: () => ({}),
    getExtension: () => null,
    getParameter: (p: number) => (p === 0x8869 ? 16 : 0),
    shaderSource: record('shaderSource'),
    compileShader: record('compileShader'),
    getShaderParameter: () => true,
    getShaderInfoLog: () => '',
    attachShader: record('attachShader'),
    bindAttribLocation: record('bindAttribLocation'),
    linkProgram: record('linkProgram'),
    deleteShader: record('deleteShader'),
    deleteProgram: record('deleteProgram'),
    useProgram: record('useProgram'),
    bindBuffer: record('bindBuffer'),
    bufferData: record('bufferData'),
    bufferSubData: record('bufferSubData'),
    deleteBuffer: record('deleteBuffer'),
    vertexAttribPointer: record('vertexAttribPointer'),
    enableVertexAttribArray: record('enableVertexAttribArray'),
    disableVertexAttribArray: record('disableVertexAttribArray'),
    drawElements: record('drawElements'),
    drawArrays: record('drawArrays'),
    uniform1f: record('uniform1f'),
    uniform1i: record('uniform1i'),
    uniform1iv: record('uniform1iv'),
    uniform2f: record('uniform2f'),
    uniform3f: record('uniform3f'),
    uniform4f: record('uniform4f'),
    uniformMatrix3fv: record('uniformMatrix3fv'),
    getProgramParameter: (_p: unknown, pname: number) => {
      if (pname === 0x8b82) return true // LINK_STATUS
      if (pname === 0x8b89) return 2 // ACTIVE_ATTRIBUTES
      if (pname === 0x8b86) return 4 // ACTIVE_UNIFORMS
      return 0
    },
    getActiveAttrib: (_p: unknown, i: number) =>
      i === 0 ? { name: 'aVertexPosition', type: 0x8b50, size: 1 } : { name: 'aTextureCoord', type: 0x8b50, size: 1 },
    getAttribLocation: (_p: unknown, name: string) => (name === 'aVertexPosition' ? 0 : 1),
    getActiveUniform: (_p: unknown, i: number) => {
      const uniforms = [
        { name: 'projectionMatrix', type: 0x8b5b, size: 1 },
        { name: 'uSampler', type: 0x8b5e, size: 1 },
        { name: 'uColor', type: 0x8b52, size: 1 },
        { name: 'uSamplers[0]', type: 0x8b5e, size: 4 },
      ]

      return uniforms[i]
    },
    getUniformLocation: (_p: unknown, name: string) => ({ name }),
    getProgramInfoLog: () => '',
    getError: () => 0,
  }

  return gl as unknown as WebGLRenderingContext & { calls: Record<string, unknown[][]> }
}

describe('GLBuffer', () => {
  test('upload：容量足够 bufferSubData，否则 bufferData', () => {
    const gl = mockGl()
    const buf = new GLBuffer(gl, gl.ARRAY_BUFFER, new Float32Array(8), gl.STATIC_DRAW)

    // 首次上传（空容量）→ bufferData
    expect(gl.calls.bufferData.length).toBe(1)

    // 更小的数据 → bufferSubData
    buf.upload(new Float32Array(4))
    expect(gl.calls.bufferSubData.length).toBe(1)

    // 更大的数据 → bufferData
    buf.upload(new Float32Array(16))
    expect(gl.calls.bufferData.length).toBe(2)
  })

  test('createVertexBuffer/createIndexBuffer 类型', () => {
    const gl = mockGl()
    const vb = GLBuffer.createVertexBuffer(gl)
    const ib = GLBuffer.createIndexBuffer(gl)

    expect(vb.type).toBe(gl.ARRAY_BUFFER)
    expect(ib.type).toBe(gl.ELEMENT_ARRAY_BUFFER)
  })
})

describe('GLShader uniform 即时上传（保留库硬依赖）', () => {
  test('setter 赋值立即调用 gl.uniformXXX', () => {
    const gl = mockGl()
    const shader = new GLShader(gl, 'attribute vec2 aVertexPosition;', 'void main(){}')

    expect(shader.attributes.aVertexPosition.location).toBe(0)
    expect(shader.attributes.aTextureCoord.location).toBe(1)

    const mat = new Float32Array(9)

    shader.uniforms.projectionMatrix = mat
    expect(gl.calls.uniformMatrix3fv.length).toBe(1)
    expect(gl.calls.uniformMatrix3fv[0][1]).toBe(false)
    expect(gl.calls.uniformMatrix3fv[0][2]).toBe(mat)

    shader.uniforms.uSampler = 2
    expect(gl.calls.uniform1i.length).toBe(1)
    expect(gl.calls.uniform1i[0][1]).toBe(2)

    shader.uniforms.uColor = [1, 0, 0, 1]
    expect(gl.calls.uniform4f.length).toBe(1)

    // 数组 uniform（size>1）→ uniform1iv
    shader.uniforms.uSamplers = [0, 1, 2, 3]
    expect(gl.calls.uniform1iv.length).toBe(1)

    // getter 返回存储值
    expect(shader.uniforms.uSampler).toBe(2)
  })

  test('PIXI.Shader 补 precision 且可 .call 继承', () => {
    const gl = mockGl()
    const shader = new Shader(gl, 'attribute vec2 aVertexPosition;', 'void main(){}')

    expect(shader instanceof Shader).toBe(true)
    expect(gl.calls.shaderSource[0][1]).toContain('precision highp float;')
    expect(gl.calls.shaderSource[1][1]).toContain('precision mediump float;')

    // 保留库 __extends 模式
    function SubShader(this: Shader, g: WebGLRenderingContext) {
      Shader.call(this, g, 'attribute vec2 aVertexPosition;', 'void main(){}')
    }
    SubShader.prototype = Object.create(Shader.prototype)
    SubShader.prototype.constructor = SubShader

    const sub = new (SubShader as unknown as { new (g: WebGLRenderingContext): Shader })(gl)

    expect(sub instanceof Shader).toBe(true)
    expect(typeof sub.bind).toBe('function')
  })
})

describe('VertexArrayObject', () => {
  test('FORCE_NATIVE 走模拟路径；draw 索引偏移 *2', () => {
    const gl = mockGl()

    VertexArrayObject.FORCE_NATIVE = true

    const vao = new VertexArrayObject(gl, { tempAttribState: new Array(16), attribState: new Array(16) })
    const vb = GLBuffer.createVertexBuffer(gl, new Float32Array(8))
    const ib = GLBuffer.createIndexBuffer(gl, new Uint16Array([0, 1, 2, 0, 2, 3]))

    vao.addIndex(ib).addAttribute(vb, { location: 0, size: 2 }, gl.FLOAT, false, 8, 0)
    vao.bind()

    expect(gl.calls.vertexAttribPointer.length).toBe(1)
    expect(gl.calls.enableVertexAttribArray.length).toBe(1)

    vao.draw(gl.TRIANGLES, 6, 3)
    expect(gl.calls.drawElements[0]).toEqual([gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 6]) // 3*2

    VertexArrayObject.FORCE_NATIVE = false
  })
})

describe('Quad', () => {
  test('initVao/map/upload', () => {
    const gl = mockGl()
    const quad = new Quad(gl)
    const shader = new GLShader(gl, 'attribute vec2 aVertexPosition; attribute vec2 aTextureCoord;', 'void main(){}')

    quad.initVao(shader)
    expect(quad.vao.attributes.length).toBe(2)
    expect(quad.vao.attributes[0].stride).toBe(16)
    expect(quad.vao.attributes[1].start).toBe(8)

    quad.map(new Rectangle(0, 0, 64, 64), new Rectangle(0, 0, 32, 32))
    expect(quad.uvs[2]).toBe(0.5)
    expect(quad.vertices[4]).toBe(32)

    quad.upload()
    expect(quad.interleaved[0]).toBe(0)
    expect(quad.interleaved[2]).toBe(0)
    expect(quad.interleaved[4]).toBe(32)
  })
})