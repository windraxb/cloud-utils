/**
 * 是否是支付宝内核
 *
 * @returns {boolean}
 * @example
 *
 * inAlipay();
 * // => false
 */
// 修复 #23：SSR 返回 false 而非 undefined
function inAlipay (): boolean {
  if (typeof navigator === 'undefined') return false

  const ua = navigator.userAgent.toLowerCase()
  return ua.indexOf('alipayclient') !== -1
}

export default inAlipay
