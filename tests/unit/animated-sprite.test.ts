/**
 * P1-2 单元测试：AnimatedSprite
 *
 * 无 DOM 环境（bun）：rAF/performance 以桩替换；验证帧推进/回绕、
 * durations 帧时长路径、播放控制回调、shared ticker 注册与原版怪癖
 * （updateTexture 不走 texture setter，不保持外部设置的宽高）。
 */
import { afterEach, beforeEach, describe, expect, test } from 'bun:test'
import { AnimatedSprite } from '../../src/extras/AnimatedSprite'
import type { FrameObject } from '../../src/extras/AnimatedSprite'
import { Sprite } from '../../src/display/Sprite'
import { BaseTexture } from '../../src/textures/BaseTexture'
import { Texture } from '../../src/textures/Texture'
import { Rectangle } from '../../src/geometry/Rectangle'
import { shared } from '../../src/ticker'
import { TextureCache } from '../../src/utils'

let rafNextId = 1

beforeEach(() => {
  rafNextId = 1
  ;(globalThis as Record<string, unknown>).requestAnimationFrame = (): number => rafNextId++
  ;(globalThis as Record<string, unknown>).cancelAnimationFrame = (): void => {}
  ;(globalThis as Record<string, unknown>).performance = { now: () => 0 }
})

afterEach(() => {
  // 清理共享 ticker，避免用例间串扰
  let listener = shared._head.next

  while (listener) {
    const next = listener.next

    listener.destroy(true)
    listener = next
  }
  shared.stop()
  delete (globalThis as Record<string, unknown>).requestAnimationFrame
  delete (globalThis as Record<string, unknown>).cancelAnimationFrame
  delete (globalThis as Record<string, unknown>).performance
})

/** 构造已加载基础纹理（不依赖 DOM） */
function loadedBase(w = 32, h = 32): BaseTexture {
  const base = new BaseTexture()

  base.hasLoaded = true
  base.source = { width: w, height: h } as unknown as HTMLImageElement
  base.width = w
  base.height = h
  base.realWidth = w
  base.realHeight = h

  return base
}

/** 生成 n 个独立纹理（可指定尺寸） */
function makeTextures(n: number, w = 32, h = 32): Texture[] {
  const base = loadedBase(w * n, h)
  const textures: Texture[] = []

  for (let i = 0; i < n; i++) {
    textures.push(new Texture(base, new Rectangle(i * w, 0, w, h)))
  }

  return textures
}

describe('AnimatedSprite 构造与导出面', () => {
  test('Sprite 子类；初始状态', () => {
    const textures = makeTextures(4)
    const anim = new AnimatedSprite(textures, false)

    expect(anim instanceof Sprite).toBe(true)
    expect(anim.totalFrames).toBe(4)
    expect(anim.currentFrame).toBe(0)
    expect(anim.texture).toBe(textures[0])
    expect(anim.playing).toBe(false)
    expect(anim.loop).toBe(true)
    expect(anim.animationSpeed).toBe(1)
    expect(anim._durations).toBeNull()
    expect(anim._autoUpdate).toBe(false)
    expect(anim.onComplete).toBeNull()
    expect(anim.onFrameChange).toBeNull()
    expect(anim.onLoop).toBeNull()
  })

  test('autoUpdate 默认 true', () => {
    const anim = new AnimatedSprite(makeTextures(2))

    expect(anim._autoUpdate).toBe(true)
    anim.destroy()
  })

  test('ES5 契约：.call 与 Object.create 子类化', () => {
    const textures = makeTextures(2)
    const host = Object.create(AnimatedSprite.prototype) as AnimatedSprite

    AnimatedSprite.call(host, textures, false)
    expect(host.totalFrames).toBe(2)
    expect(host.texture).toBe(textures[0])

    function Sub(this: AnimatedSprite): void {
      AnimatedSprite.call(this, textures, false)
    }
    Sub.prototype = Object.create(AnimatedSprite.prototype)
    const sub = new (Sub as unknown as { new (): AnimatedSprite })()

    expect(sub instanceof AnimatedSprite).toBe(true)
    expect(sub instanceof Sprite).toBe(true)
  })

  test('FrameObject[] 构造启用 durations', () => {
    const textures = makeTextures(3)
    const frames: FrameObject[] = textures.map((texture, i) => ({ texture, time: 100 + i * 50 }))
    const anim = new AnimatedSprite(frames, false)

    expect(anim._durations).toEqual([100, 150, 200])
    expect(anim.textures).toEqual(textures)
    expect(anim.texture).toBe(textures[0])
  })
})

describe('AnimatedSprite 帧推进（均匀路径）', () => {
  test('update 按 animationSpeed × deltaTime 推进', () => {
    const anim = new AnimatedSprite(makeTextures(4), false)

    anim.update(1)
    expect(anim.currentFrame).toBe(1)
    anim.update(1.5)
    expect(anim.currentFrame).toBe(2)
    anim.animationSpeed = 0.5
    anim.update(1)
    expect(anim.currentFrame).toBe(3) // 2.5 + 0.5 = 3
  })

  test('currentFrame 负时间回绕', () => {
    const anim = new AnimatedSprite(makeTextures(4), false)

    anim.gotoAndStop(-1)
    expect(anim.currentFrame).toBe(3)
    anim.gotoAndStop(-4)
    expect(anim.currentFrame === 0).toBe(true) // 原版怪癖：-4%4+4 得 -0
    anim.gotoAndStop(-5)
    expect(anim.currentFrame).toBe(3)
  })

  test('loop=true 越过末尾回绕并触发 onLoop', () => {
    const anim = new AnimatedSprite(makeTextures(3), false)
    let loops = 0

    anim.onLoop = () => loops++
    anim.gotoAndStop(2)
    anim.update(1) // 3 → 回绕到 0
    expect(anim.currentFrame).toBe(0)
    expect(loops).toBe(1)
    expect(anim.playing).toBe(false) // update 不改变 playing
  })

  test('loop=false 到末尾停止并触发 onComplete', () => {
    const anim = new AnimatedSprite(makeTextures(3), false)
    let completed = 0

    anim.loop = false
    anim.onComplete = () => completed++
    anim.play()
    anim.update(5)
    expect(anim.currentFrame).toBe(2)
    expect(anim.playing).toBe(false)
    expect(completed).toBe(1)
    anim.update(5) // 已停止，_currentTime 仍推进但 gotoAndStop 钳制
    expect(completed).toBe(2)
  })

  test('倒放：负 animationSpeed；loop=false 回退到 0 触发 onComplete', () => {
    const anim = new AnimatedSprite(makeTextures(3), false)
    let completed = 0
    let loops = 0

    anim.animationSpeed = -1
    anim.onComplete = () => completed++
    anim.onLoop = () => loops++
    anim.gotoAndStop(1)
    anim.update(1) // 1 → 0
    expect(anim.currentFrame).toBe(0)
    anim.update(1) // 0 → -1 → 回绕 2（loop=true）
    expect(anim.currentFrame).toBe(2)
    expect(loops).toBe(1) // 倒放回绕 currentFrame > previousFrame
    anim.loop = false
    anim.gotoAndStop(0)
    anim.update(1) // < 0 → gotoAndStop(0)
    expect(anim.currentFrame).toBe(0)
    expect(completed).toBe(1)
  })

  test('onFrameChange 仅在帧变化时触发', () => {
    const anim = new AnimatedSprite(makeTextures(4), false)
    const changes: number[] = []

    anim.onFrameChange = (frame) => changes.push(frame)
    anim.update(0.5) // 0 → 0（floor 0.5 = 0）
    expect(changes).toEqual([])
    anim.update(0.5) // → 1
    expect(changes).toEqual([1])
    anim.gotoAndStop(3)
    expect(changes).toEqual([1, 3])
    anim.gotoAndStop(3) // 同帧不触发
    expect(changes).toEqual([1, 3])
  })
})

describe('AnimatedSprite durations 路径', () => {
  test('按帧时长(ms)推进：dt=6 对应 100ms', () => {
    const textures = makeTextures(3)
    const anim = new AnimatedSprite(textures.map((texture) => ({ texture, time: 100 })), false)

    anim.update(3) // 50ms → 帧内 0.5
    expect(anim.currentFrame).toBe(0)
    expect(anim._currentTime).toBeCloseTo(0.5, 10)
    anim.update(3) // 再 50ms → 1.0
    expect(anim.currentFrame).toBe(1)
    expect(anim._currentTime).toBeCloseTo(1, 10)
  })

  test('不等长帧时长', () => {
    const textures = makeTextures(2)
    const anim = new AnimatedSprite([
      { texture: textures[0], time: 100 },
      { texture: textures[1], time: 300 },
    ], false)

    anim.update(6) // 100ms → 帧 1
    expect(anim.currentFrame).toBe(1)
    anim.update(6) // 100ms / 300ms → 帧 1 内 1/3
    expect(anim.currentFrame).toBe(1)
    expect(anim._currentTime).toBeCloseTo(1 + 1 / 3, 10)
    anim.update(12) // 200ms → 累计 300ms → 帧 2（回绕 0）
    expect(anim.currentFrame).toBe(0)
  })

  test('大 delta 跨多帧', () => {
    const textures = makeTextures(4)
    const anim = new AnimatedSprite(textures.map((texture) => ({ texture, time: 100 })), false)

    anim.update(18) // 300ms → 帧 3
    expect(anim.currentFrame).toBe(3)
  })

  test('倒放 durations', () => {
    const textures = makeTextures(3)
    const anim = new AnimatedSprite(textures.map((texture) => ({ texture, time: 100 })), false)

    anim.animationSpeed = -1
    anim.gotoAndStop(2)
    anim.update(6) // -100ms → 帧 1
    expect(anim.currentFrame).toBe(1)
  })
})

describe('AnimatedSprite 播放控制与 shared ticker', () => {
  test('play/stop 注册/移除 shared（HIGH 优先级）', () => {
    const anim = new AnimatedSprite(makeTextures(2))

    anim.play()
    expect(anim.playing).toBe(true)
    expect(shared.started).toBe(true) // shared.autoStart
    expect(shared._head.next).not.toBeNull()
    expect(shared._head.next!.priority).toBe(25) // UPDATE_PRIORITY.HIGH
    expect(shared._head.next!.context).toBe(anim)
    anim.play() // 重复 play 不重复注册
    expect(shared._head.next!.next).toBeNull()
    anim.stop()
    expect(anim.playing).toBe(false)
    expect(shared._head.next).toBeNull()
    anim.stop() // 重复 stop 安全
  })

  test('autoUpdate=false 不注册 shared', () => {
    const anim = new AnimatedSprite(makeTextures(2), false)

    anim.play()
    expect(anim.playing).toBe(true)
    expect(shared._head.next).toBeNull()
    anim.stop()
  })

  test('gotoAndPlay 跳帧并播放', () => {
    const anim = new AnimatedSprite(makeTextures(4))

    anim.gotoAndPlay(2)
    expect(anim.currentFrame).toBe(2)
    expect(anim.playing).toBe(true)
    anim.destroy()
  })

  test('destroy 停止并从 shared 移除', () => {
    const anim = new AnimatedSprite(makeTextures(2))

    anim.play()
    anim.destroy()
    expect(anim.playing).toBe(false)
    expect(shared._head.next).toBeNull()
    expect(anim._texture).toBeNull()
  })

  test('textures setter 切换数组并重置到帧 0', () => {
    const anim = new AnimatedSprite(makeTextures(4), false)
    const changes: number[] = []

    anim.onFrameChange = (frame) => changes.push(frame)
    anim.gotoAndStop(2)
    const next = makeTextures(2, 16, 16)

    anim.textures = next
    expect(anim.totalFrames).toBe(2)
    expect(anim.currentFrame).toBe(0)
    expect(anim.texture).toBe(next[0])
    expect(changes).toEqual([2, 0]) // gotoAndStop(0) 先按新数组回绕到帧 2，再 updateTexture 到帧 0
  })
})

describe('AnimatedSprite 原版怪癖与静态工厂', () => {
  test('updateTexture 不走 texture setter：外部设置的宽高不保持', () => {
    const base = loadedBase(64, 32)
    const t0 = new Texture(base, new Rectangle(0, 0, 32, 32))
    const t1 = new Texture(base, new Rectangle(32, 0, 16, 32))
    const anim = new AnimatedSprite([t0, t1], false)

    anim.width = 100 // scale.x = 100/32
    anim.gotoAndStop(1)
    // 原版行为：_texture 直接替换，scale 不变 → width 随 orig 变化
    expect(anim.texture).toBe(t1)
    expect(anim.width).toBeCloseTo(100 / 32 * 16, 10)
    expect(anim._textureID).toBe(-1)
  })

  test('fromFrames 从纹理缓存构建', () => {
    const textures = makeTextures(3)

    Texture.addToCache(textures[0], 'anim-f0')
    Texture.addToCache(textures[1], 'anim-f1')
    Texture.addToCache(textures[2], 'anim-f2')
    const anim = AnimatedSprite.fromFrames(['anim-f0', 'anim-f1', 'anim-f2'])

    expect(anim.totalFrames).toBe(3)
    expect(anim.texture).toBe(TextureCache['anim-f0'] as Texture)
    anim.destroy()
    Texture.removeFromCache('anim-f0')
    Texture.removeFromCache('anim-f1')
    Texture.removeFromCache('anim-f2')
  })
})