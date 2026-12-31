declare module 'earcut' {
  /** 多边形三角剖分（mapbox earcut，MIT） */
  export default function earcut(data: number[], holeIndices?: number[] | null, dim?: number): number[]
}