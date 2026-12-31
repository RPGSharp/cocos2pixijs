/**
 * 是否可在单帧内多次上传同一缓冲（对照 pixi.js 27312-27319 行）
 * iOS 上存在性能问题，故禁用。
 */
export function canUploadSameBuffer(): boolean {
  const ios =
    typeof navigator !== 'undefined' && !!navigator.platform && /iPad|iPhone|iPod/.test(navigator.platform)

  return !ios
}