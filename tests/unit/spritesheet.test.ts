/**
 * P1-2 单元测试：Spritesheet
 *
 * 无 DOM 环境（bun）：基础纹理手工置为已加载，验证 JSON 解析
 * （rotated/trimmed/分辨率）、缓存登记、分批与销毁语义。
 */
import { describe, expect, test } from 'bun:test'
import { Spritesheet } from '../../src/textures/Spritesheet'
import type { SpritesheetData } from '../../src/textures/Spritesheet'
import { BaseTexture } from '../../src/textures/BaseTexture'
import { Texture } from '../../src/textures/Texture'
import { TextureCache } from '../../src/utils'

/** 构造已加载基础纹理（不依赖 DOM；source 为尺寸桩，供 update() 读取） */
function loadedBase(w = 128, h = 128): BaseTexture {
  const base = new BaseTexture()

  base.hasLoaded = true
  base.source = { width: w, height: h } as unknown as HTMLImageElement
  base.width = w
  base.height = h
  base.realWidth = w
  base.realHeight = h

  return base
}

function sheetData(): SpritesheetData {
  return {
    frames: {
      normal: {
        frame: { x: 0, y: 0, w: 32, h: 24 },
        sourceSize: { w: 32, h: 24 },
        spriteSourceSize: { x: 0, y: 0, w: 32, h: 24 },
      },
      rotated: {
        frame: { x: 32, y: 0, w: 24, h: 32 },
        rotated: true,
        sourceSize: { w: 32, h: 24 },
        spriteSourceSize: { x: 0, y: 0, w: 32, h: 24 },
      },
      trimmed: {
        frame: { x: 64, y: 0, w: 20, h: 16 },
        trimmed: true,
        sourceSize: { w: 32, h: 24 },
        spriteSourceSize: { x: 6, y: 4, w: 20, h: 16 },
      },
    },
    meta: { scale: '1' },
  }
}

describe('Spritesheet 解析', () => {
  test('BATCH_SIZE 静态 getter 为 1000', () => {
    expect(Spritesheet.BATCH_SIZE).toBe(1000)
  })

  test('普通/旋转/裁剪帧几何与缓存登记', () => {
    const base = loadedBase()
    const sheet = new Spritesheet(base, sheetData())
    let parsed: Record<string, Texture> | undefined

    sheet.parse((textures) => {
      parsed = textures
    })
    expect(parsed).toBe(sheet.textures) // 小图集同步完成

    const normal = sheet.textures.normal

    expect(normal.frame.x).toBe(0)
    expect(normal.frame.width).toBe(32)
    expect(normal.frame.height).toBe(24)
    expect(normal.rotate).toBe(0)
    expect(normal.trim).toBeNull()
    expect(normal.orig.width).toBe(32)
    expect(normal.valid).toBe(true)

    const rotated = sheet.textures.rotated

    expect(rotated.frame.width).toBe(32) // 宽高互换
    expect(rotated.frame.height).toBe(24)
    expect(rotated.rotate).toBe(2)

    const trimmed = sheet.textures.trimmed

    expect(trimmed.trim!.x).toBe(6)
    expect(trimmed.trim!.y).toBe(4)
    expect(trimmed.trim!.width).toBe(20)
    expect(trimmed.orig.width).toBe(32)

    expect(TextureCache.normal).toBe(normal)
    expect(Texture.fromFrame('rotated')).toBe(rotated)
  })

  test('meta.scale=2：分辨率与几何减半并回写 baseTexture', () => {
    const base = loadedBase()
    const data = sheetData()

    data.meta.scale = '2'
    const sheet = new Spritesheet(base, data)

    expect(sheet.resolution).toBe(2)
    expect(base.resolution).toBe(2)
    sheet.parse(() => {})
    expect(sheet.textures.normal.frame.width).toBe(16)
    expect(sheet.textures.normal.orig.width).toBe(16)
    expect(sheet.textures.trimmed.trim!.x).toBe(3)
  })

  test('resolutionFilename 的 @2x 前缀优先于 meta.scale', () => {
    const base = loadedBase()
    const data = sheetData()

    data.meta.scale = '1'
    const sheet = new Spritesheet(base, data, 'sheet@2x.png')

    expect(sheet.resolution).toBe(2)
  })

  test('baseTexture.imageUrl 提供分辨率', () => {
    const base = loadedBase()

    base.imageUrl = 'atlas@0.5x.png'
    const sheet = new Spritesheet(base, sheetData())

    expect(sheet.resolution).toBe(0.5)
  })

  test('无 frame 数据的条目跳过', () => {
    const base = loadedBase()
    const data = sheetData()

    ;(data.frames as Record<string, unknown>).broken = { sourceSize: { w: 1, h: 1 } }
    const sheet = new Spritesheet(base, data)

    sheet.parse(() => {})
    expect(sheet.textures.broken).toBeUndefined()
    expect(Object.keys(sheet.textures).length).toBe(3)
  })

  test('超过 BATCH_SIZE 分批异步解析', async () => {
    const base = loadedBase(4096, 4096)
    const frames: SpritesheetData['frames'] = {}

    for (let i = 0; i < 1001; i++) {
      frames['f' + i] = {
        frame: { x: (i % 64) * 16, y: Math.floor(i / 64) * 16, w: 16, h: 16 },
        sourceSize: { w: 16, h: 16 },
        spriteSourceSize: { x: 0, y: 0, w: 16, h: 16 },
      }
    }
    const sheet = new Spritesheet(base, { frames, meta: { scale: '1' } })
    const done = new Promise<Record<string, Texture>>((resolve) => sheet.parse(resolve))

    expect(Object.keys(sheet.textures).length).toBe(1000) // 首批同步
    const textures = await done

    expect(Object.keys(textures).length).toBe(1001)
    expect(sheet._batchIndex).toBe(0) // 完成后归零
  })

  test('destroy：默认保留 baseTexture，destroyBase=true 一并销毁', () => {
    const base = loadedBase()
    const sheet = new Spritesheet(base, sheetData())

    sheet.parse(() => {})
    const tex = sheet.textures.normal

    sheet.destroy()
    expect(tex.valid).toBe(false)
    expect(sheet.textures).toBeNull()
    expect(sheet.data).toBeNull()
    expect(sheet.baseTexture).toBeNull()
    expect(base.hasLoaded).toBe(true) // 未销毁 base

    const base2 = loadedBase()
    const sheet2 = new Spritesheet(base2, sheetData())

    sheet2.parse(() => {})
    sheet2.destroy(true)
    expect(base2.source).toBeNull()
  })

  test('ES5 契约：.call 与原型方法', () => {
    const host = Object.create(Spritesheet.prototype) as Spritesheet
    const base = loadedBase()

    Spritesheet.call(host, base, sheetData())
    expect(host.resolution).toBe(1)
    expect(host._frameKeys!.length).toBe(3)
    expect(typeof host.parse).toBe('function')
  })
})