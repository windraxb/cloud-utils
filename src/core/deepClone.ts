/**
 * 深层克隆对象
 *
 * @param obj
 * @returns {any}
 * @example
 *
 * const a = { foo: 'bar', obj: { a: 1, b: 2 } };
 * const b = deepClone(a);
 * // => a !== b, a.obj !== b.obj
 */
// 修复 #3, #27：完全重写，正确处理 null、Date、RegExp 和数组
function deepClone<T>(obj: T): T {
  if (obj === null || typeof obj !== 'object') return obj
  if (obj instanceof Date) return new Date(obj.getTime()) as unknown as T
  if (obj instanceof RegExp) return new RegExp(obj.source, obj.flags) as unknown as T
  if (Array.isArray(obj)) return obj.map(item => deepClone(item)) as unknown as T

  const clone = {} as { [K in keyof T]: T[K] }
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      clone[key] = deepClone(obj[key])
    }
  }
  return clone
}

export default deepClone
