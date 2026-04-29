/**
 * 是否是UC浏览器内核
 *
 * @returns {boolean}
 * @example
 *
 * inUCBrowser();
 * // => false
 */
// 修复 #23：SSR 返回 false 而非 undefined
function inUCBrowser (): boolean {
  if (typeof navigator === 'undefined') return false

  const ua = navigator.userAgent.toLowerCase()

  return ua.indexOf('ucbrowser') !== -1
}

export default inUCBrowser
