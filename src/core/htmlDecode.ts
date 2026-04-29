/**
 * html字符解码
 *
 * @param {string} str
 * @returns {string}
 * @example
 *
 * htmlDecode('&lt;script&gt;');
 * // => <script>
 */
// 修复 #11：'\\n' 改为 '\n'；非字符串返回空串
function htmlDecode (str: string | null | undefined): string {
  if (typeof str !== 'string') return ''
  if (str.length === 0) return ''

  const s = str.replace(/&amp;/g, '&')

  return s.replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#39;/g, '\'')
    .replace(/&nbsp;/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/<br>/g, '\n')
}

export default htmlDecode
