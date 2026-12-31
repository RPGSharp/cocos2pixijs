/**
 * checkMaxIfStatmentsInShader —— 探测 shader 支持的最大 if 分支数
 * （对照 pixi.js 20235-20292 行）
 */
import { glCore } from '../../../glCore'

const fragTemplate = [
  'precision mediump float;',
  'void main(void){',
  'float test = 0.1;',
  '%forloop%',
  'gl_FragColor = vec4(0.0);',
  '}',
].join('\n')

function generateIfTestSrc(maxIfs: number): string {
  let src = ''

  for (let i = 0; i < maxIfs; ++i) {
    if (i > 0) {
      src += '\nelse '
    }

    if (i < maxIfs - 1) {
      src += 'if(test == ' + i + '.0){}'
    }
  }

  return src
}

export function checkMaxIfStatmentsInShader(maxIfs: number, gl?: WebGLRenderingContext): number {
  const createTempContext = !gl

  if (maxIfs === 0) {
    throw new Error('Invalid value of `0` passed to `checkMaxIfStatementsInShader`')
  }

  if (createTempContext) {
    const tinyCanvas = document.createElement('canvas')

    tinyCanvas.width = 1
    tinyCanvas.height = 1

    gl = glCore.createContext(tinyCanvas)
  }

  const shader = gl!.createShader(gl!.FRAGMENT_SHADER)!

  for (;;) {
    const fragmentSrc = fragTemplate.replace(/%forloop%/gi, generateIfTestSrc(maxIfs))

    gl!.shaderSource(shader, fragmentSrc)
    gl!.compileShader(shader)

    if (!gl!.getShaderParameter(shader, gl!.COMPILE_STATUS)) {
      maxIfs = (maxIfs / 2) | 0
    } else {
      break
    }
  }

  if (createTempContext) {
    const ext = gl!.getExtension('WEBGL_lose_context')

    if (ext) {
      ext.loseContext()
    }
  }

  return maxIfs
}