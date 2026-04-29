/**
 * 是否为 HTML 标签
 *
 * @param str
 * @returns {boolean}
 * @example
 *
 * isHTML('<p>123</p>');
 * // => true
 */
function isHTML (str: string): boolean {
  const reg = /<("[^"]*"|'[^']*'|[^'">])*>/

  return reg.test(str)
}

export default isHTML
