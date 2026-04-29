/**
 * 是否是微信内核
 *
 * @returns {boolean}
 * @example
 *
 * inWeixin();
 * // => false
 */
// 修复 #23：SSR 返回 false 而非 undefined
function inWeixin (): boolean {
  if (typeof navigator === 'undefined') return false

  const ua = navigator.userAgent.toLowerCase()

  return ua.indexOf('micromessenger') !== -1
}

export default inWeixin
