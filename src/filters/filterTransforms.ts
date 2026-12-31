/**
 * filterTransforms —— 滤镜坐标变换（对照 pixi.js 18511-18573 行）
 */
import { Matrix } from '../math/Matrix'
import type { Matrix as MatrixType } from '../math/Matrix'
import type { Rectangle as RectangleType } from '../geometry/Rectangle'
import type { Sprite as SpriteType } from '../display/Sprite'

/** 滤镜坐标 → 屏幕空间 */
export function calculateScreenSpaceMatrix(outputMatrix: MatrixType, filterArea: RectangleType, textureSize: { width: number; height: number }): MatrixType {
  const mappedMatrix = outputMatrix.identity()

  mappedMatrix.translate(filterArea.x / textureSize.width, filterArea.y / textureSize.height)

  mappedMatrix.scale(textureSize.width, textureSize.height)

  return mappedMatrix
}

/** 滤镜坐标 → 归一化屏幕空间（filterArea 映射到 0..1） */
export function calculateNormalizedScreenSpaceMatrix(outputMatrix: MatrixType, filterArea: RectangleType, textureSize: { width: number; height: number }): MatrixType {
  const mappedMatrix = outputMatrix.identity()

  mappedMatrix.translate(filterArea.x / textureSize.width, filterArea.y / textureSize.height)

  const translateScaleX = textureSize.width / filterArea.width
  const translateScaleY = textureSize.height / filterArea.height

  mappedMatrix.scale(translateScaleX, translateScaleY)

  return mappedMatrix
}

/** 基于精灵变换映射滤镜坐标（SpriteMaskFilter 依赖） */
export function calculateSpriteMatrix(outputMatrix: MatrixType, filterArea: RectangleType, textureSize: { width: number; height: number }, sprite: SpriteType): MatrixType {
  const worldTransform = sprite.worldTransform.copy(Matrix.TEMP_MATRIX)
  const texture = sprite._texture.baseTexture

  const mappedMatrix = outputMatrix.identity()

  const ratio = textureSize.height / textureSize.width

  mappedMatrix.translate(filterArea.x / textureSize.width, filterArea.y / textureSize.height)

  mappedMatrix.scale(1, ratio)

  const translateScaleX = textureSize.width / texture.width
  const translateScaleY = textureSize.height / texture.height

  worldTransform.tx /= texture.width * translateScaleX

  // 原版注释：free beer for anyone who can explain why this makes sense!
  worldTransform.ty /= texture.width * translateScaleX

  worldTransform.invert()
  mappedMatrix.prepend(worldTransform)

  mappedMatrix.scale(1, 1 / ratio)

  mappedMatrix.scale(translateScaleX, translateScaleY)

  mappedMatrix.translate(sprite.anchor.x, sprite.anchor.y)

  return mappedMatrix
}