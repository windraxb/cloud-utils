/**
 * 获取location.href参数
 *
 * @param name
 * @returns {string | null}
 * @example
 *
 * window.location.href = 'http://www.baidu.com/?a=1&b=2';
 *
 * getLocationHrefParam('a');
 * // => 1
 */
// 辅助函数：转义正则特殊字符
function escapeRegExp (str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

// 修复 #6：r !== null → m !== null；修复 #7：正则注入
function getLocationHrefParam (name: string): string | null {
  // 修复 #6：检查 m 而非 r
  // 修复 #7：使用 escapeRegExp 防止正则注入
  const r = new RegExp('(\\?|#|&)' + escapeRegExp(name) + '=([^&#]*)(&|#|$)')
  const m = window.location.href.match(r)

  if (m !== null) return decodeURIComponent(m[2] || '')
  return null
}

export default getLocationHrefParam
