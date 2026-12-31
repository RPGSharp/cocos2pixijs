import { describe, expect, test } from 'bun:test'
import { backend, cocos2pixi, flipY, mvVersion, pixiVersion, version } from '../../src/extensions'

describe('cocos2pixi 扩展命名空间', () => {
  test('版本与后端信息', () => {
    expect(version).toBe('0.1.0')
    expect(pixiVersion).toBe('4.5.4')
    expect(mvVersion).toBe('1.6.3')
    expect(backend.name).toBe('cocos2d')
  })

  test('flipY 坐标系翻转', () => {
    expect(flipY(0, 624)).toBe(624)
    expect(flipY(624, 624)).toBe(0)
    expect(flipY(100, 624)).toBe(524)
    // 两次翻转还原
    expect(flipY(flipY(123, 624), 624)).toBe(123)
  })

  test('扩展命名空间为普通可变对象（可被使用方扩展）', () => {
    expect(Object.isExtensible(cocos2pixi)).toBe(true)
    expect(cocos2pixi.flipY).toBe(flipY)
    expect(cocos2pixi.version).toBe(version)
    // 属性可写
    const descriptor = Object.getOwnPropertyDescriptor(cocos2pixi, 'flipY')
    expect(descriptor?.writable).toBe(true)
  })
})