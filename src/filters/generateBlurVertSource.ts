/**
 * generateBlurVertSource —— 模糊顶点着色器生成器（对照 pixi.js 32531-32573 行）
 *
 * 内部模块，不进 PIXI 导出面。
 * 顶点阶段按 strength 偏移生成 kernelSize 个采样坐标（x 或 y 方向），
 * sampleIndex = i - (ceil(kernelSize/2) - 1)，原版以 '.0' 后缀拼成浮点字面量。
 */

const vertTemplate = [
  'attribute vec2 aVertexPosition;',
  'attribute vec2 aTextureCoord;',
  'uniform float strength;',
  'uniform mat3 projectionMatrix;',
  'varying vec2 vBlurTexCoords[%size%];',
  'void main(void)',
  '{',
  'gl_Position = vec4((projectionMatrix * vec3((aVertexPosition), 1.0)).xy, 0.0, 1.0);',
  '%blur%',
  '}',
].join('\n')

/** 按核尺寸与方向生成顶点着色器（对照原版 generateVertBlurSource） */
export function generateBlurVertSource(kernelSize: number, x: boolean): string {
  const halfLength = Math.ceil(kernelSize / 2)

  let vertSource = vertTemplate

  let blurLoop = ''
  let template: string

  if (x) {
    template = 'vBlurTexCoords[%index%] = aTextureCoord + vec2(%sampleIndex% * strength, 0.0);'
  } else {
    template = 'vBlurTexCoords[%index%] = aTextureCoord + vec2(0.0, %sampleIndex% * strength);'
  }

  for (let i = 0; i < kernelSize; i++) {
    let blur = template.replace('%index%', String(i))

    blur = blur.replace('%sampleIndex%', i - (halfLength - 1) + '.0')

    blurLoop += blur
    blurLoop += '\n'
  }

  vertSource = vertSource.replace('%blur%', blurLoop)
  vertSource = vertSource.replace('%size%', String(kernelSize))

  return vertSource
}