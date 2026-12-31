/**
 * PIXI.extras.AnimatedSprite —— 帧动画精灵（对照 pixi.js 29724-30084 行）
 *
 * 关键语义：
 * - textures 可为 Texture[] 或 FrameObject[]（{texture, time}，后者启用 durations 路径）；
 * - setter 末尾 gotoAndStop(0) + updateTexture()（构造时即触发一次 onFrameChange(0)）；
 * - updateTexture 直接写 _texture 并置 _textureID=-1（不走 Sprite.texture setter，
 *   不触发 _onTextureUpdate 的宽高保持逻辑——原版行为，保留）；
 * - currentFrame 对负时间取模后回绕；durations 路径按帧时长(ms)推进，
 *   支持负 animationSpeed 倒放（Math.sign）；
 * - play/stop 通过 ticker.shared 以 UPDATE_PRIORITY.HIGH 注册/移除 update；
 * - v4.5.4 仅在 extras 命名空间导出（顶层无 AnimatedSprite；MovieClip 别名属 deprecation）。
 */
import { UPDATE_PRIORITY } from '../const'
import { Sprite } from '../display/Sprite'
import type { Sprite as SpriteType } from '../display/Sprite'
import type { DestroyOptions } from '../display/Container'
import { Texture } from '../textures/Texture'
import type { Texture as TextureType } from '../textures/Texture'
import { shared } from '../ticker'

/** 带时长的帧对象 */
export interface FrameObject {
  texture: TextureType
  /** 帧时长（毫秒） */
  time: number
}

export interface AnimatedSprite extends SpriteType {
  _textures: TextureType[]
  _durations: number[] | null
  _autoUpdate: boolean
  animationSpeed: number
  loop: boolean
  onComplete: (() => void) | null
  onFrameChange: ((currentFrame: number) => void) | null
  onLoop: (() => void) | null
  _currentTime: number
  playing: boolean

  readonly totalFrames: number
  textures: TextureType[] | FrameObject[]
  readonly currentFrame: number

  stop(): void
  play(): void
  gotoAndStop(frameNumber: number): void
  gotoAndPlay(frameNumber: number): void
  update(deltaTime: number): void
  updateTexture(): void
}

export interface AnimatedSpriteConstructor {
  new (textures: TextureType[] | FrameObject[], autoUpdate?: boolean): AnimatedSprite
  (textures: TextureType[] | FrameObject[], autoUpdate?: boolean): void
  prototype: AnimatedSprite
  fromFrames(frames: string[]): AnimatedSprite
  fromImages(images: string[]): AnimatedSprite
}

export const AnimatedSprite = function (
  this: AnimatedSprite,
  textures: TextureType[] | FrameObject[],
  autoUpdate?: boolean,
) {
  Sprite.call(this, textures[0] instanceof Texture ? (textures[0] as TextureType) : (textures[0] as FrameObject).texture)

  this._textures = null as unknown as TextureType[]
  this._durations = null

  // 触发 textures setter（内部 gotoAndStop(0) + updateTexture()）
  this.textures = textures

  this._autoUpdate = autoUpdate !== false
  this.animationSpeed = 1
  this.loop = true
  this.onComplete = null
  this.onFrameChange = null
  this.onLoop = null
  this._currentTime = 0
  this.playing = false
} as AnimatedSpriteConstructor

AnimatedSprite.prototype = Object.create(Sprite.prototype)
AnimatedSprite.prototype.constructor = AnimatedSprite

AnimatedSprite.prototype.stop = function (this: AnimatedSprite): void {
  if (!this.playing) {
    return
  }

  this.playing = false
  if (this._autoUpdate) {
    shared.remove(this.update, this)
  }
}

AnimatedSprite.prototype.play = function (this: AnimatedSprite): void {
  if (this.playing) {
    return
  }

  this.playing = true
  if (this._autoUpdate) {
    shared.add(this.update, this, UPDATE_PRIORITY.HIGH)
  }
}

AnimatedSprite.prototype.gotoAndStop = function (this: AnimatedSprite, frameNumber: number): void {
  this.stop()

  const previousFrame = this.currentFrame

  this._currentTime = frameNumber

  if (previousFrame !== this.currentFrame) {
    this.updateTexture()
  }
}

AnimatedSprite.prototype.gotoAndPlay = function (this: AnimatedSprite, frameNumber: number): void {
  const previousFrame = this.currentFrame

  this._currentTime = frameNumber

  if (previousFrame !== this.currentFrame) {
    this.updateTexture()
  }

  this.play()
}

AnimatedSprite.prototype.update = function (this: AnimatedSprite, deltaTime: number): void {
  const elapsed = this.animationSpeed * deltaTime
  const previousFrame = this.currentFrame

  if (this._durations !== null) {
    let lag = (this._currentTime % 1) * this._durations[this.currentFrame]

    lag += (elapsed / 60) * 1000

    while (lag < 0) {
      this._currentTime--
      lag += this._durations[this.currentFrame]
    }

    const sign = Math.sign(this.animationSpeed * deltaTime)

    this._currentTime = Math.floor(this._currentTime)

    while (lag >= this._durations[this.currentFrame]) {
      lag -= this._durations[this.currentFrame] * sign
      this._currentTime += sign
    }

    this._currentTime += lag / this._durations[this.currentFrame]
  } else {
    this._currentTime += elapsed
  }

  if (this._currentTime < 0 && !this.loop) {
    this.gotoAndStop(0)

    if (this.onComplete) {
      this.onComplete()
    }
  } else if (this._currentTime >= this._textures.length && !this.loop) {
    this.gotoAndStop(this._textures.length - 1)

    if (this.onComplete) {
      this.onComplete()
    }
  } else if (previousFrame !== this.currentFrame) {
    if (this.loop && this.onLoop) {
      if (this.animationSpeed > 0 && this.currentFrame < previousFrame) {
        this.onLoop()
      } else if (this.animationSpeed < 0 && this.currentFrame > previousFrame) {
        this.onLoop()
      }
    }

    this.updateTexture()
  }
}

AnimatedSprite.prototype.updateTexture = function (this: AnimatedSprite): void {
  this._texture = this._textures[this.currentFrame]
  this._textureID = -1

  if (this.onFrameChange) {
    this.onFrameChange(this.currentFrame)
  }
}

AnimatedSprite.prototype.destroy = function (this: AnimatedSprite, options?: DestroyOptions | boolean): void {
  this.stop()
  Sprite.prototype.destroy.call(this, options)
}

// ---- 静态工厂 ----

AnimatedSprite.fromFrames = function (frames: string[]): AnimatedSprite {
  const textures: TextureType[] = []

  for (let i = 0; i < frames.length; ++i) {
    textures.push(Texture.fromFrame(frames[i]))
  }

  return new AnimatedSprite(textures)
}

AnimatedSprite.fromImages = function (images: string[]): AnimatedSprite {
  const textures: TextureType[] = []

  for (let i = 0; i < images.length; ++i) {
    textures.push(Texture.fromImage(images[i]))
  }

  return new AnimatedSprite(textures)
}

// ---- 访问器 ----

Object.defineProperty(AnimatedSprite.prototype, 'totalFrames', {
  enumerable: true,
  configurable: true,
  get(this: AnimatedSprite): number {
    return this._textures.length
  },
})

Object.defineProperty(AnimatedSprite.prototype, 'textures', {
  enumerable: true,
  configurable: true,
  get(this: AnimatedSprite): TextureType[] {
    return this._textures
  },
  set(this: AnimatedSprite, value: TextureType[] | FrameObject[]) {
    if (value[0] instanceof Texture) {
      this._textures = value as TextureType[]
      this._durations = null
    } else {
      this._textures = []
      this._durations = []

      for (let i = 0; i < value.length; i++) {
        this._textures.push((value[i] as FrameObject).texture)
        this._durations!.push((value[i] as FrameObject).time)
      }
    }
    this.gotoAndStop(0)
    this.updateTexture()
  },
})

Object.defineProperty(AnimatedSprite.prototype, 'currentFrame', {
  enumerable: true,
  configurable: true,
  get(this: AnimatedSprite): number {
    let currentFrame = Math.floor(this._currentTime) % this._textures.length

    if (currentFrame < 0) {
      currentFrame += this._textures.length
    }

    return currentFrame
  },
})