/**
 * 过滤对象中为空的属性
 *
 * @param obj
 * @returns {object}
 * @example
 *
 * filterEmptyPropObj({name: 'foo', sex: ''})
 * // => {name: 'foo'}
 */
// 修复 #19：先浅拷贝再 delete
function filterEmptyPropObj (obj: Record<string, any>): object {
  if (typeof obj !== 'object' || obj === null) return obj

  const result = { ...obj }
  for (const key in result) {
    if (Object.prototype.hasOwnProperty.call(result, key) &&
      (result[key] === null || result[key] === undefined || result[key] === '')) {
      delete result[key]
    }
  }
  return result
}

export default filterEmptyPropObj
