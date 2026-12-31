/**
 * PIXI.GraphicsData —— 图形绘制数据（对照 pixi.js 11907-12012 行）
 *
 * MV WindowLayer 遮罩直接改写 graphicsData[0].shape（Rectangle）的
 * x/y/width/height，故 shape 必须为可变引用。
 */
import type { Circle as CircleType } from '../geometry/Circle'
import type { Ellipse as EllipseType } from '../geometry/Ellipse'
import type { Polygon as PolygonType } from '../geometry/Polygon'
import type { Rectangle as RectangleType } from '../geometry/Rectangle'
import type { RoundedRectangle as RoundedRectangleType } from '../geometry/RoundedRectangle'

/** 可绘制形状联合 */
export type GraphicsShape = RectangleType | RoundedRectangleType | CircleType | EllipseType | PolygonType

export interface GraphicsData {
  lineWidth: number
  nativeLines: boolean
  lineColor: number
  lineAlpha: number
  _lineTint: number
  fillColor: number | null | undefined
  fillAlpha: number
  _fillTint: number | null | undefined
  fill: boolean
  holes: GraphicsShape[]
  shape: GraphicsShape
  type: number
  /** 构建期临时点集（buildLine/buildCircle 等使用） */
  points?: number[]
  clone(): GraphicsData
  addHole(shape: GraphicsShape): void
  destroy(): void
}

export interface GraphicsDataConstructor {
  new (
    lineWidth: number,
    lineColor: number,
    lineAlpha: number,
    fillColor: number | null | undefined,
    fillAlpha: number,
    fill: boolean,
    nativeLines: boolean,
    shape: GraphicsShape,
  ): GraphicsData
  (
    lineWidth: number,
    lineColor: number,
    lineAlpha: number,
    fillColor: number | null | undefined,
    fillAlpha: number,
    fill: boolean,
    nativeLines: boolean,
    shape: GraphicsShape,
  ): void
  prototype: GraphicsData
}

export const GraphicsData = function (
  this: GraphicsData,
  lineWidth: number,
  lineColor: number,
  lineAlpha: number,
  fillColor: number | null | undefined,
  fillAlpha: number,
  fill: boolean,
  nativeLines: boolean,
  shape: GraphicsShape,
) {
  this.lineWidth = lineWidth
  this.nativeLines = nativeLines

  this.lineColor = lineColor
  this.lineAlpha = lineAlpha
  this._lineTint = lineColor

  this.fillColor = fillColor
  this.fillAlpha = fillAlpha
  this._fillTint = fillColor

  this.fill = fill

  this.holes = []
  this.shape = shape
  this.type = shape.type
} as GraphicsDataConstructor

GraphicsData.prototype.clone = function (this: GraphicsData): GraphicsData {
  return new GraphicsData(
    this.lineWidth,
    this.lineColor,
    this.lineAlpha,
    this.fillColor,
    this.fillAlpha,
    this.fill,
    this.nativeLines,
    this.shape,
  )
}

GraphicsData.prototype.addHole = function (this: GraphicsData, shape: GraphicsShape): void {
  this.holes.push(shape)
}

GraphicsData.prototype.destroy = function (this: GraphicsData): void {
  this.shape = null as unknown as GraphicsShape
  this.holes = null as unknown as GraphicsShape[]
}