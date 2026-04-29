/**
 * html字符编码
 *
 * @param str
 * @returns {string}
 * @example
 *
 * htmlEncode('<script>');
 * // => &lt;script&gt;
 */
// 修复 #21：非字符串输入返回空串；空格编码改为只处理连续/首尾空格
function htmlEncode (str: string | unknown): string {
  if (typeof str !== 'string') return ''
  if (str.length === 0) return ''

  const s = str.replace(/&/g, '&amp;')

  return s.replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/'/g, '&#39;')
    .replace(/\s+/g, (match) => {
      // 只处理连续空格或首尾空格
      if (match.length > 1 || s.indexOf(match) === 0 || s.lastIndexOf(match) === s.length - match.length) {
        return '&nbsp;'.repeat(match.length)
      }
      return ' '
    })
    .replace(/"/g, '&quot;')
    .replace(/\n/g, '<br>')
}

export default htmlEncode
