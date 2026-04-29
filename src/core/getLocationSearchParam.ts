/**
 * 获取location.search的参数
 *
 * @param name
 * @returns {string | null}
 * @example
 *
 * window.location.href = 'http://www.baidu.com/?a=1&b=2';
 *
 * getLocationSearchParam('a');
 * // => 1
 */
// 辅助函数：转义正则特殊字符
function escapeRegExp (str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

// 修复 #7：正则注入修复
function getLocationSearchParam (name: string): string | null {
  // 修复 #7：使用 escapeRegExp 防止正则注入
  const reg = new RegExp('(^|&)' + escapeRegExp(name) + '=([^&]*)(&|$)')
  const r = window.location.search.substr(1).match(reg)

  if (r !== null) return decodeURIComponent(r[2])

  return null
}

export default getLocationSearchParam
