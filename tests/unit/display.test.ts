import { describe, expect, test } from 'bun:test'
import { Container } from '../../src/display/Container'
import { DisplayObject } from '../../src/display/DisplayObject'
import { Graphics } from '../../src/display/Graphics'
import { Sprite } from '../../src/display/Sprite'
import { Rectangle } from '../../src/geometry/Rectangle'
import { Point } from '../../src/math'
import { BaseTexture } from '../../src/textures/BaseTexture'
import { Texture } from '../../src/textures/Texture'
import { SHAPES } from '../../src/const'

/** 构造一个已加载的纹理（不依赖 DOM） */
function makeTexture(w = 64, h = 48): Texture {
  const base = new BaseTexture()

  base.hasLoaded = true
  base.width = w
  base.height = h
  base.realWidth = w
  base.realHeight = h

  return new Texture(base)
}

describe('Container 子对象管理', () => {
  test('addChild/removed 事件与 _parentID/_boundsID', () => {
    const parent = new Container()
    const child = new Container()
    let added: unknown = null
    let removed: unknown = null

    child.on('added', (p: unknown) => {
      added = p
    })
    child.on('removed', (p: unknown) => {
      removed = p
    })

    const boundsID = parent._boundsID

    parent.addChild(child)
    expect(child.parent).toBe(parent)
    expect(added).toBe(parent)
    expect(parent._boundsID).toBe(boundsID + 1)
    expect(child.transform._parentID).toBe(-1)

    parent.removeChild(child)
    expect(child.parent).toBeNull()
    expect(removed).toBe(parent)
  })

  test('addChild 自动从旧父移除', () => {
    const a = new Container()
    const b = new Container()
    const child = new Container()

    a.addChild(child)
    b.addChild(child)
    expect(a.children.length).toBe(0)
    expect(b.children.length).toBe(1)
  })

  test('addChildAt/getChildAt/swapChildren/setChildIndex', () => {
    const c = new Container()
    const a = new Container()
    const b = new Container()

    c.addChild(a, b)
    expect(c.getChildAt(0)).toBe(a)

    c.swapChildren(a, b)
    expect(c.getChildAt(0)).toBe(b)

    c.setChildIndex(b, 1)
    expect(c.getChildAt(1)).toBe(b)

    expect(() => c.addChildAt(a, 99)).toThrow()
    expect(() => c.getChildAt(99)).toThrow()
  })

  test('removeChildren/removeChildAt', () => {
    const c = new Container()
    const a = new Container()
    const b = new Container()
    const d = new Container()

    c.addChild(a, b, d)

    const removed = c.removeChildren(0, 2)

    expect(removed.length).toBe(2)
    expect(c.children.length).toBe(1)
    expect(a.parent).toBeNull()

    // beginIndex < 0 时 range > end → 抛 RangeError（原版语义）
    expect(() => c.removeChildren(-1, 2)).toThrow(RangeError)

    // endIndex 超出长度时 splice 自动截断
    const rest = c.removeChildren(0, 5)

    expect(rest.length).toBe(1)
    expect(c.children.length).toBe(0)

    // 空容器 removeChildren() 返回 []
    expect(c.removeChildren()).toEqual([])
    expect(() => c.removeChildAt(0)).toThrow()
  })

  test('多参数 addChild/removeChild', () => {
    const c = new Container()
    const a = new Container()
    const b = new Container()

    c.addChild(a, b)
    expect(c.children.length).toBe(2)

    c.removeChild(a, b)
    expect(c.children.length).toBe(0)
  })
})

describe('DisplayObject 变换与属性', () => {
  test('updateTransform 传播 worldAlpha/worldTransform', () => {
    const parent = new Container()
    const child = new Container()

    parent.addChild(child)
    // 根节点需临时父（渲染器在 render 时提供 _tempDisplayObjectParent）
    parent.parent = parent._tempDisplayObjectParent as unknown as Container
    parent.alpha = 0.5
    parent.position.set(10, 20)
    child.position.set(5, 5)

    parent.updateTransform()

    expect(child.worldAlpha).toBeCloseTo(0.5, 10)
    expect(child.worldTransform.tx).toBe(15)
    expect(child.worldTransform.ty).toBe(25)
  })

  test('x/y/position/scale 访问器', () => {
    const o = new Container()

    o.x = 10
    o.y = 20
    expect(o.position.x).toBe(10)
    expect(o.transform.position.y).toBe(20)

    o.position = new Point(1, 2)
    expect(o.x).toBe(1)

    o.scale = new Point(2, 3)
    expect(o.scale.x).toBe(2)

    o.rotation = 1
    expect(o.transform.rotation).toBe(1)
  })

  test('filters getter/setter 拷贝数组（MV 依赖）', () => {
    const o = new Container()
    const f = { enabled: true }

    o.filters = [f]
    const got = o.filters!

    expect(got).not.toBe(o._filters)
    expect(got[0]).toBe(f)

    got.push({ enabled: false })
    expect(o._filters!.length).toBe(1)

    o.filters = null
    expect(o.filters).toBeNull()
  })

  test('mask setter 切换 renderable', () => {
    const o = new Container()
    const mask = new Graphics()

    o.mask = mask
    expect(mask.renderable).toBe(false)

    o.mask = null
    expect(mask.renderable).toBe(true)
  })

  test('setTransform/worldVisible/toGlobal/toLocal', () => {
    const parent = new Container()
    const child = new Container()

    parent.addChild(child)
    parent.parent = parent._tempDisplayObjectParent as unknown as Container
    parent.position.set(100, 100)
    child.setTransform(10, 20, 2, 2)
    parent.updateTransform()

    expect(child.scale.x).toBe(2)

    const global = child.toGlobal(new Point(0, 0))

    expect(global.x).toBeCloseTo(110, 6)
    expect(global.y).toBeCloseTo(120, 6)

    const local = child.toLocal(global)

    expect(local.x).toBeCloseTo(0, 6)
    expect(local.y).toBeCloseTo(0, 6)

    expect(child.worldVisible).toBe(true)
    parent.visible = false
    expect(child.worldVisible).toBe(false)
  })

  test('displayObjectUpdateTransform 原型别名', () => {
    expect(DisplayObject.prototype.displayObjectUpdateTransform).toBe(DisplayObject.prototype.updateTransform)
    expect(Container.prototype.containerUpdateTransform).toBe(Container.prototype.updateTransform)
  })
})

describe('Sprite', () => {
  test('texture setter 与 _onTextureUpdate 缩放保持', () => {
    const tex = makeTexture(64, 48)
    const s = new Sprite(tex)

    expect(s.texture).toBe(tex)
    expect(s.width).toBe(64)
    expect(s.height).toBe(48)

    s.width = 128
    expect(s.scale.x).toBe(2)

    // 纹理更新后保持外部设置的宽度
    s._onTextureUpdate()
    expect(s.scale.x).toBe(2)
  })

  test('calculateVertices（anchor 0.5）', () => {
    const s = new Sprite(makeTexture(10, 20))

    s.anchor.set(0.5, 0.5)
    s.position.set(100, 100)
    s.parent = new Container()
    s.updateTransform()
    s.calculateVertices()

    const vd = s.vertexData

    expect(vd[0]).toBeCloseTo(95, 6)
    expect(vd[1]).toBeCloseTo(90, 6)
    expect(vd[4]).toBeCloseTo(105, 6)
    expect(vd[5]).toBeCloseTo(110, 6)

    // 缓存：再次调用不重算
    const id = s._transformID

    s.calculateVertices()
    expect(s._transformID).toBe(id)
  })

  test('tint/_tintRGB', () => {
    const s = new Sprite()

    expect(s.tint).toBe(0xffffff)
    s.tint = 0xff8040
    expect(s._tintRGB).toBe((0xff8040 >> 16) + (0xff8040 & 0xff00) + ((0xff8040 & 0xff) << 16))
  })

  test('getLocalBounds 快速路径与 containsPoint', () => {
    const s = new Sprite(makeTexture(10, 20))

    s.anchor.set(0.5, 0.5)

    const lb = s.getLocalBounds()

    expect(lb.x).toBe(-5)
    expect(lb.y).toBe(-10)
    expect(lb.width).toBe(10)
    expect(lb.height).toBe(20)

    s.position.set(0, 0)
    s.parent = new Container()
    s.updateTransform()
    expect(s.containsPoint(new Point(0, 0))).toBe(true)
    expect(s.containsPoint(new Point(100, 100))).toBe(false)
  })

  test('pluginName 默认 sprite', () => {
    expect(new Sprite().pluginName).toBe('sprite')
  })
})

describe('Graphics', () => {
  test('beginFill/drawRect/endFill 与 shape 可变（MV 遮罩依赖）', () => {
    const g = new Graphics()

    g.beginFill(0xff0000, 0.5)
    g.drawRect(1, 2, 30, 40)
    g.endFill()

    expect(g.graphicsData.length).toBe(1)
    const data = g.graphicsData[0]

    expect(data.type).toBe(SHAPES.RECT)
    expect(data.fillColor).toBe(0xff0000)
    expect(data.fillAlpha).toBe(0.5)
    expect(data.fill).toBe(true)

    // MV WindowLayer 直接改写 shape
    const shape = data.shape as Rectangle

    shape.x = 5
    shape.width = 50
    expect((g.graphicsData[0].shape as Rectangle).x).toBe(5)

    expect(g.isFastRect()).toBe(true)
  })

  test('clear 重置 dirty/boundsDirty', () => {
    const g = new Graphics()

    g.beginFill(0).drawRect(0, 0, 10, 10).endFill()
    const dirty = g.dirty

    g.clear()
    expect(g.graphicsData.length).toBe(0)
    expect(g.dirty).toBe(dirty + 1)
    expect(g.boundsDirty).toBe(-1)
    expect(g.currentPath).toBeNull()
  })

  test('moveTo/lineTo/lineStyle 路径逻辑', () => {
    const g = new Graphics()

    g.lineStyle(2, 0x00ff00, 1)
    g.moveTo(0, 0)
    g.lineTo(10, 10)

    expect(g.graphicsData.length).toBe(1)
    expect(g.currentPath!.shape.type).toBe(SHAPES.POLY)

    // 中途换样式 → 新路径
    g.lineStyle(4, 0x0000ff, 1)
    expect(g.graphicsData.length).toBe(2)
  })

  test('updateLocalBounds 与 _calculateBounds', () => {
    const g = new Graphics()

    g.beginFill(0).drawRect(10, 20, 30, 40).endFill()
    g.updateLocalBounds()

    expect(g._localBounds.minX).toBe(10)
    expect(g._localBounds.maxX).toBe(40)

    g.parent = new Container()
    g.updateTransform()
    g._calculateBounds()
    expect(g._bounds.minX).toBe(10)
  })

  test('drawCircle/drawEllipse/drawPolygon/drawRoundedRect', () => {
    const g = new Graphics()

    g.drawCircle(0, 0, 5)
    g.drawEllipse(0, 0, 5, 3)
    g.drawPolygon([0, 0, 1, 0, 1, 1])
    g.drawRoundedRect(0, 0, 10, 10, 2)

    expect(g.graphicsData.map((d) => d.type)).toEqual([SHAPES.CIRC, SHAPES.ELIP, SHAPES.POLY, SHAPES.RREC])
  })

  test('containsPoint', () => {
    const g = new Graphics()

    g.beginFill(0).drawRect(0, 0, 10, 10).endFill()
    g.parent = new Container()
    g.updateTransform()

    expect(g.containsPoint(new Point(5, 5))).toBe(true)
    expect(g.containsPoint(new Point(15, 5))).toBe(false)
  })
})

describe('MV 继承契约（display）', () => {
  test('Container：.call + Object.create + 原型捕获', () => {
    const capturedRenderCanvas = Container.prototype.renderCanvas

    function MVContainer(this: Container) {
      Container.call(this)
    }
    MVContainer.prototype = Object.create(Container.prototype)
    MVContainer.prototype.constructor = MVContainer

    const c = new (MVContainer as unknown as { new (): Container })()

    expect(c instanceof Container).toBe(true)
    expect(typeof capturedRenderCanvas).toBe('function')
    capturedRenderCanvas.call(c, { maskManager: { pushMask() {}, popMask() {} }, plugins: {} })
  })

  test('Sprite：_renderCanvas_PIXI 捕获模式', () => {
    // MV rpg_core.js 加载时捕获原型方法
    const proto = Sprite.prototype as unknown as Record<string, unknown>

    proto._renderCanvas_PIXI = Sprite.prototype._renderCanvas
    proto._renderWebGL_PIXI = Sprite.prototype._renderWebGL

    function MVSprite(this: Sprite) {
      Sprite.call(this)
    }
    MVSprite.prototype = Object.create(Sprite.prototype)
    MVSprite.prototype.constructor = MVSprite

    const s = new (MVSprite as unknown as { new (): Sprite })()

    expect(typeof (s as unknown as Record<string, unknown>)._renderCanvas_PIXI).toBe('function')
  })

  test('Graphics：.call 继承', () => {
    function MVGraphics(this: Graphics) {
      Graphics.call(this)
    }
    MVGraphics.prototype = Object.create(Graphics.prototype)
    MVGraphics.prototype.constructor = MVGraphics

    const g = new (MVGraphics as unknown as { new (): Graphics })()

    g.beginFill(0).drawRect(0, 0, 1, 1).endFill()
    expect(g.graphicsData.length).toBe(1)
  })
})