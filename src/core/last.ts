/**
 * 获取数组的最后一项
 *
 * @param array
 * @returns {any}
 * @example
 *
 * last(['1,2,3']);
 * // => '3';
 */
// 修复 #28：非数组返回 undefined
function last (array: unknown): any {
  if (!Array.isArray(array)) return undefined
  return array.slice(-1)[0]
}

export default last
