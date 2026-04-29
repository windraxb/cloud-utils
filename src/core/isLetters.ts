/**
 * 是否为字母
 *
 * @param val
 * @returns {boolean}
 * @example
 *
 * isLetters('1234');
 * // => false
 */
function isLetters (val: string): boolean {
  const reg = /^[a-z]+$/i

  return reg.test(val)
}

export default isLetters
