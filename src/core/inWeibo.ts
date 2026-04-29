/**
 * 是否是微博内核
 *
 * @returns {boolean}
 * @example
 *
 * inWeibo();
 * // => false
 */
// 修复 #23：SSR 返回 false 而非 undefined
function inWeibo (): boolean {
  if (typeof navigator === 'undefined') return false

  const ua = navigator.userAgent.toLowerCase()

  return ua.indexOf('weibo') !== -1
}

export default inWeibo
