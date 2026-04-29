/**
 * 是否为数字
 *
 * @param val
 * @returns {boolean}
 * @example
 *
 * isDigit('abc');
 * // => false
 */
function isDigit (val: string): boolean {
  const reg = /^-?\d*\.?\d+$/

  return reg.test(val)
}

export default isDigit
