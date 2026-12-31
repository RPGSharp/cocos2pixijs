/**
 * PIXI.Filter —— 滤镜基类（对照 pixi.js 18270-18427 行）
 *
 * uniformData 从 GLSL 源解析（extractUniformsFromSrc）；
 * glShaders 按 CONTEXT_UID 缓存（M9 FilterManager 使用）；
 * canvas 渲染器不应用滤镜（与原版一致）。
 */
import { BLEND_MODES } from '../const'
import { settings } from '../settings'
import { uid } from '../utils'
import { defaultValue } from '../glCore/shader'
import type { RenderTarget as RenderTargetType } from '../renderers/webgl/RenderTarget'
import type { Matrix as MatrixType } from '../math/Matrix'
import type { Sprite as SpriteType } from '../display/Sprite'

const SOURCE_KEY_MAP: Record<string, number> = {}

/** 从 GLSL 源提取 uniform（对照 pixi.js 18445-18491 行） */
export function extractUniformsFromSrc(vertexSrc: string, fragmentSrc: string, _mask?: string): Record<string, { value: unknown; name: string; type: string }> {
  const vertUniforms = extractUniformsFromString(vertexSrc)
  const fragUniforms = extractUniformsFromString(fragmentSrc)

  return Object.assign(vertUniforms, fragUniforms)
}

function extractUniformsFromString(string: string): Record<string, { value: unknown; name: string; type: string }> {
  const maskRegex = new RegExp('^(projectionMatrix|uSampler|filterArea|filterClamp)$')

  const uniforms: Record<string, { value: unknown; name: string; type: string }> = {}

  const lines = string.replace(/\s+/g, ' ').split(/\s*;\s*/)

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim()

    if (line.indexOf('uniform') > -1) {
      const splitLine = line.split(' ')
      const type = splitLine[1]

      let name = splitLine[2]
      let size = 1

      if (name.indexOf('[') > -1) {
        const nameSplit = name.split(/\[|]/)

        name = nameSplit[0]
        size *= Number(nameSplit[1])
      }

      if (!name.match(maskRegex)) {
        uniforms[name] = {
          value: defaultValue(type, size),
          name,
          type,
        }
      }
    }
  }

  return uniforms
}

/** FilterManager 最小契约（M9 完整实现；P1-3 补齐模糊/位移滤镜所需能力） */
export interface FilterManagerLike {
  renderer: { gl: WebGLRenderingContext }
  applyFilter(filter: Filter, input: unknown, output: unknown, clear?: boolean): void
  getRenderTarget(clear?: boolean, resolution?: number): RenderTargetType
  returnRenderTarget(renderTarget: RenderTargetType): void
  calculateSpriteMatrix(outputMatrix: MatrixType, sprite: SpriteType): MatrixType
}

export interface Filter {
  vertexSrc: string
  fragmentSrc: string
  _blendMode: number
  uniformData: Record<string, { value: unknown; name: string; type: string }>
  uniforms: Record<string, unknown>
  glShaders: Record<number, unknown>
  glShaderKey: number | string
  padding: number
  resolution: number
  enabled: boolean
  autoFit: boolean
  blendMode: number
  apply(filterManager: FilterManagerLike, input: unknown, output: unknown, clear?: boolean, currentState?: unknown): void
}

export interface FilterConstructor {
  new (vertexSrc?: string, fragmentSrc?: string, uniforms?: Record<string, { value: unknown; name: string; type: string }>): Filter
  (vertexSrc?: string, fragmentSrc?: string, uniforms?: Record<string, { value: unknown; name: string; type: string }>): void
  prototype: Filter
  readonly defaultVertexSrc: string
  readonly defaultFragmentSrc: string
}

export const Filter = function (
  this: Filter,
  vertexSrc?: string,
  fragmentSrc?: string,
  uniforms?: Record<string, { value: unknown; name: string; type: string }>,
) {
  this.vertexSrc = vertexSrc || Filter.defaultVertexSrc
  this.fragmentSrc = fragmentSrc || Filter.defaultFragmentSrc

  this._blendMode = BLEND_MODES.NORMAL

  this.uniformData = uniforms || extractUniformsFromSrc(this.vertexSrc, this.fragmentSrc, 'projectionMatrix|uSampler')

  this.uniforms = {}

  for (const i in this.uniformData) {
    this.uniforms[i] = this.uniformData[i].value
  }

  this.glShaders = {}

  if (!SOURCE_KEY_MAP[this.vertexSrc + this.fragmentSrc]) {
    SOURCE_KEY_MAP[this.vertexSrc + this.fragmentSrc] = uid()
  }

  this.glShaderKey = SOURCE_KEY_MAP[this.vertexSrc + this.fragmentSrc]

  this.padding = 4
  this.resolution = settings.RESOLUTION
  this.enabled = true
  this.autoFit = true
} as FilterConstructor

Filter.prototype.apply = function (this: Filter, filterManager: FilterManagerLike, input: unknown, output: unknown, clear?: boolean, _currentState?: unknown): void {
  filterManager.applyFilter(this, input, output, clear)
}

Object.defineProperty(Filter.prototype, 'blendMode', {
  enumerable: true,
  configurable: true,
  get(this: Filter): number {
    return this._blendMode
  },
  set(this: Filter, value: number) {
    this._blendMode = value
  },
})

Object.defineProperty(Filter, 'defaultVertexSrc', {
  enumerable: true,
  configurable: true,
  get(): string {
    return [
      'attribute vec2 aVertexPosition;',
      'attribute vec2 aTextureCoord;',
      'uniform mat3 projectionMatrix;',
      'uniform mat3 filterMatrix;',
      'varying vec2 vTextureCoord;',
      'varying vec2 vFilterCoord;',
      'void main(void){',
      '   gl_Position = vec4((projectionMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);',
      '   vFilterCoord = ( filterMatrix * vec3( aTextureCoord, 1.0)  ).xy;',
      '   vTextureCoord = aTextureCoord ;',
      '}',
    ].join('\n')
  },
})

Object.defineProperty(Filter, 'defaultFragmentSrc', {
  enumerable: true,
  configurable: true,
  get(): string {
    return [
      'varying vec2 vTextureCoord;',
      'varying vec2 vFilterCoord;',
      'uniform sampler2D uSampler;',
      'uniform sampler2D filterSampler;',
      'void main(void){',
      '   vec4 masky = texture2D(filterSampler, vFilterCoord);',
      '   vec4 sample = texture2D(uSampler, vTextureCoord);',
      '   vec4 color;',
      '   if(mod(vFilterCoord.x, 1.0) > 0.5)',
      '   {',
      '     color = vec4(1.0, 0.0, 0.0, 1.0);',
      '   }',
      '   else',
      '   {',
      '     color = vec4(0.0, 1.0, 0.0, 1.0);',
      '   }',
      '   gl_FragColor = mix(sample, masky, 0.5);',
      '   gl_FragColor *= sample.a;',
      '}',
    ].join('\n')
  },
})