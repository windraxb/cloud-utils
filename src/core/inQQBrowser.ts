/**
 * 是否是QQ浏览器内核
 *
 * @returns {boolean}
 * @example
 *
 * inQQBrowser();
 * // => false
 */
// 修复 #23：SSR 返回 false 而非 undefined
function inQQBrowser (): boolean {
  if (typeof navigator === 'undefined') return false

  const ua = navigator.userAgent.toLowerCase()

  return ua.indexOf('mqqbrowser') !== -1
}

export default inQQBrowser
