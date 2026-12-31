/**
 * generateMultiTextureShader —— 多纹理批处理 shader（对照 pixi.js 22261-22308 行）
 */
import { Shader } from '../../../shader/Shader'
import type { Shader as ShaderType } from '../../../shader/Shader'

const fragTemplate = [
  'varying vec2 vTextureCoord;',
  'varying vec4 vColor;',
  'varying float vTextureId;',
  'uniform sampler2D uSamplers[%count%];',
  'void main(void){',
  'vec4 color;',
  'float textureId = floor(vTextureId+0.5);',
  '%forloop%',
  'gl_FragColor = color * vColor;',
  '}',
].join('\n')

const vertexSrc =
  'precision highp float;\r\nattribute vec2 aVertexPosition;\r\nattribute vec2 aTextureCoord;\r\nattribute vec4 aColor;\r\nattribute float aTextureId;\r\n\r\nuniform mat3 projectionMatrix;\r\n\r\nvarying vec2 vTextureCoord;\r\nvarying vec4 vColor;\r\nvarying float vTextureId;\r\n\r\nvoid main(void){\r\n    gl_Position = vec4((projectionMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);\r\n\r\n    vTextureCoord = aTextureCoord;\r\n    vTextureId = aTextureId;\r\n    vColor = aColor;\r\n}\r\n'

function generateSampleSrc(maxTextures: number): string {
  let src = '\n\n'

  for (let i = 0; i < maxTextures; i++) {
    if (i > 0) {
      src += '\nelse '
    }

    if (i < maxTextures - 1) {
      src += 'if(textureId == ' + i + '.0)'
    }

    src += '\n{'
    src += '\n\tcolor = texture2D(uSamplers[' + i + '], vTextureCoord);'
    src += '\n}'
  }

  src += '\n\n'

  return src
}

export function generateMultiTextureShader(gl: WebGLRenderingContext, maxTextures: number): ShaderType {
  let fragmentSrc = fragTemplate

  fragmentSrc = fragmentSrc.replace(/%count%/gi, String(maxTextures))
  fragmentSrc = fragmentSrc.replace(/%forloop%/gi, generateSampleSrc(maxTextures))

  const shader = new Shader(gl, vertexSrc, fragmentSrc)

  const sampleValues: number[] = []

  for (let i = 0; i < maxTextures; i++) {
    sampleValues[i] = i
  }

  shader.bind()
  shader.uniforms.uSamplers = sampleValues

  return shader
}