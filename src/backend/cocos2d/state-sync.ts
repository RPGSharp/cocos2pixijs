/**
 * 裸 GL 调用后的 cc 状态缓存同步
 *
 * 本版本 cocos2d 无 cc.gl 门面，状态缓存为扁平字段（CCGLStateCache.js）：
 *   cc._currentShaderProgram / cc._currentBoundTexture[16] / cc._blendingSource / cc._blendingDest
 *
 * 严禁调用 cc.glInvalidateStateCache()——其内部 cc.kmGLFreeAll() 会置空矩阵栈，
 * 后续 cc.projection_matrix_stack.top 访问将抛错且无重建路径。
 */
import { getCc, hasCc } from './cc-access'

/**
 * 失效 cc 的 program/texture/blend 缓存，使后续 cc.gl* 调用真正写入 GL。
 * 在 API 层/保留库的裸 GL 调用（useProgram/bindTexture/blendFunc 等）之后调用。
 */
export function syncCcStateCache(): void {
  if (!hasCc()) {
    return
  }
  const cc = getCc()

  if (!cc.ENABLE_GL_STATE_CACHE) {
    return
  }

  cc._currentShaderProgram = -1

  if (cc._currentBoundTexture) {
    for (let i = 0; i < cc._currentBoundTexture.length; i++) {
      cc._currentBoundTexture[i] = -1
    }
  }

  cc._blendingSource = -1
  cc._blendingDest = -1

  if (cc.setProjectionMatrixDirty) {
    cc.setProjectionMatrixDirty()
  }
}