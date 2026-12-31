import { describe, expect, test } from 'bun:test'
import { Rectangle } from '../../src/geometry/Rectangle'
import { BaseRenderTexture } from '../../src/textures/BaseRenderTexture'
import { BaseTexture } from '../../src/textures/BaseTexture'
import { RenderTexture } from '../../src/textures/RenderTexture'
import { Texture } from '../../src/textures/Texture'
import { TextureTransform } from '../../src/textures/TextureTransform'
import { TextureUvs } from '../../src/textures/TextureUvs'
import { BaseTextureCache, TextureCache } from '../../src/utils'

/** 构造已加载基础纹理（不依赖 DOM） */
function loadedBase(w = 64, h = 48): BaseTexture {
  const base = new BaseTexture()

  base.hasLoaded = true
  base.width = w
  base.height = h
  base.realWidth = w
  base.realHeight = h

  return base
}

describe('BaseTexture', () => {
  test('默认值与 uid', () => {
    const a = new BaseTexture()
    const b = new BaseTexture()

    expect(b.uid).toBe(a.uid + 1)
    expect(a.width).toBe(100)
    expect(a.hasLoaded).toBe(false)
    expect(a.premultipliedAlpha).toBe(true)
    expect(a.mipmap).toBe(true)
    expect(a.wrapMode).toBe(0)
    expect(a._glTextures).toEqual({})
    expect(a.textureCacheIds).toEqual([])
  })

  test('dispose 事件', () => {
    const base = new BaseTexture()
    let disposed = false

    base.on('dispose', () => {
      disposed = true
    })
    base.dispose()
    expect(disposed).toBe(true)
  })

  test('缓存 addToCache/removeFromCache', () => {
    const base = new BaseTexture()

    BaseTexture.addToCache(base, 'test-base')
    expect(BaseTextureCache['test-base']).toBe(base)
    expect(base.textureCacheIds).toContain('test-base')

    BaseTexture.removeFromCache('test-base')
    expect(BaseTextureCache['test-base']).toBeUndefined()
  })
})

describe('Texture', () => {
  test('noFrame 自动跟随尺寸 + valid + _uvs', () => {
    const base = loadedBase(64, 48)
    const tex = new Texture(base)

    expect(tex.noFrame).toBe(false) // hasLoaded 时构造即设 frame
    expect(tex.valid).toBe(true)
    expect(tex.frame.width).toBe(64)
    expect(tex._uvs).not.toBeNull()
    expect(tex.width).toBe(64)
    expect(tex.height).toBe(48)
  })

  test('frame 越界抛错（MV 依赖）', () => {
    const base = loadedBase(64, 48)
    const tex = new Texture(base)

    expect(() => {
      tex.frame = new Rectangle(0, 0, 200, 200)
    }).toThrow(/frame does not fit/)
  })

  test('未加载时 once(loaded) 与 onBaseTextureLoaded', () => {
    const base = new BaseTexture()
    const tex = new Texture(base)

    expect(tex.valid).toBe(false)

    base.hasLoaded = true
    base.width = 32
    base.height = 16
    base.emit('loaded', base)

    expect(tex.valid).toBe(true)
    expect(tex.frame.width).toBe(32)
    expect(tex._updateID).toBeGreaterThan(0)
  })

  test('onBaseTextureUpdated 跟随尺寸并递增 _updateID', () => {
    const base = loadedBase()
    const tex = new Texture(base)
    const id = tex._updateID

    base.width = 128
    base.height = 96
    base.emit('update', base)

    expect(tex._updateID).toBe(id + 1)
    expect(tex.frame.width).toBe(128)
  })

  test('clone/destroy', () => {
    const tex = new Texture(loadedBase())
    const clone = tex.clone()

    expect(clone).not.toBe(tex)
    expect(clone.baseTexture).toBe(tex.baseTexture)

    clone.destroy()
    expect(clone.valid).toBe(false)
    expect(tex.baseTexture).not.toBeNull() // 不销毁 base
  })

  test('EMPTY 不可销毁', () => {
    expect(Texture.EMPTY).toBeDefined()
    Texture.EMPTY.destroy() // 空操作
    expect(Texture.EMPTY.valid).toBe(false)
  })

  test('缓存 addToCache/removeFromCache', () => {
    const tex = new Texture(loadedBase())

    Texture.addToCache(tex, 'test-tex')
    expect(TextureCache['test-tex']).toBe(tex)

    Texture.removeFromCache(tex)
    expect(TextureCache['test-tex']).toBeUndefined()
  })

  test('rotate 奇数抛错 / true 兼容为 2', () => {
    expect(() => new Texture(loadedBase(), undefined, undefined, undefined, 3)).toThrow(/diamond-shaped/)
    const tex = new Texture(loadedBase(), undefined, undefined, undefined, true)

    expect(tex.rotate).toBe(2)
  })
})

describe('TextureUvs', () => {
  test('set 无旋转', () => {
    const uvs = new TextureUvs()

    uvs.set(new Rectangle(16, 8, 32, 16), { width: 64, height: 48 }, 0)
    expect(uvs.x0).toBeCloseTo(16 / 64, 10)
    expect(uvs.y0).toBeCloseTo(8 / 48, 10)
    expect(uvs.x2).toBeCloseTo(48 / 64, 10)
    expect(uvs.y2).toBeCloseTo(24 / 48, 10)
  })
})

describe('BaseRenderTexture/RenderTexture', () => {
  test('BaseRenderTexture 默认值与 resize 事件', () => {
    const brt = new BaseRenderTexture(100, 100)

    expect(brt.hasLoaded).toBe(true)
    expect(brt.valid).toBe(false)
    expect(brt.realWidth).toBe(100)

    let updated = false

    brt.on('update', () => {
      updated = true
    })
    brt.resize(200, 150)
    expect(updated).toBe(true)
    expect(brt.width).toBe(200)
    expect(brt.realWidth).toBe(200)
    expect(brt.valid).toBe(true)

    // 相同尺寸不触发
    updated = false
    brt.resize(200, 150)
    expect(updated).toBe(false)
  })

  test('RenderTexture.create 与 resize', () => {
    const rt = RenderTexture.create(80, 60)

    expect(rt.valid).toBe(true)
    expect(rt.width).toBe(80)
    expect(rt._uvs).not.toBeNull()

    rt.resize(160, 120)
    expect(rt.width).toBe(160)
    expect((rt.baseTexture as BaseRenderTexture).width).toBe(160)

    rt.resize(10, 10, true)
    expect((rt.baseTexture as BaseRenderTexture).width).toBe(160) // 不调整 base
  })
})

describe('TextureTransform', () => {
  test('update 计算 mapCoord/uClampFrame（pixi-picture 依赖）', () => {
    const base = loadedBase(64, 48)
    const tex = new Texture(base)
    const tt = new TextureTransform(tex)

    expect(tt.update()).toBe(true)
    expect(tt.update()).toBe(false) // 缓存：_updateID 未变

    // mapCoord：uvs 差值
    expect(tt.mapCoord.a).toBeCloseTo(1, 6)
    expect(tt.mapCoord.d).toBeCloseTo(1, 6)

    // uClampFrame：含 0.5 margin
    const margin = 0.5
    expect(tt.uClampFrame[0]).toBeCloseTo((0 + margin) / 64, 6)
    expect(tt.uClampFrame[2]).toBeCloseTo((64 - margin) / 64, 6)

    // 纹理更新后强制刷新
    tex._updateID++
    expect(tt.update()).toBe(true)

    // multiplyUvs
    const uvs = new Float32Array([0, 0, 1, 1])
    const out = tt.multiplyUvs(uvs)

    expect(out[0]).toBeCloseTo(tt.mapCoord.tx, 6)
  })

  test('texture setter 重置缓存', () => {
    const tt = new TextureTransform(new Texture(loadedBase()))

    tt.update()
    tt.texture = new Texture(loadedBase())
    expect(tt._lastTextureID).toBe(-1)
  })
})