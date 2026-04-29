/**
 * 两个值之间的深入比较，以确定它们是否相等
 *
 * @param a
 * @param b
 * @returns {boolean}
 * @example
 *
 * equals({ a: [2, { e: 3 }], b: [4], c: 'foo' }, { a: [2, { e: 3 }], b: [4], c: 'foo' });
 *
 * // => true
 */
// 修复 #8：重排 null/falsy 检查顺序，校验双方向 key 存在
function equals (a: unknown, b: unknown): boolean {
  // 先检查 null/undefined
  if (a === null || a === undefined || b === null || b === undefined) return a === b
  // 严格相等
  if (a === b) return true
  // Date 比较
  if (a instanceof Date && b instanceof Date) return a.getTime() === b.getTime()
  // 非对象类型直接比较
  if (typeof a !== 'object' || typeof b !== 'object') return a === b
  // 原型检查
  if (Object.getPrototypeOf(a) !== Object.getPrototypeOf(b)) return false

  const keysA = Object.keys(a as object)
  const keysB = Object.keys(b as object)

  // 修复 #8：检查双方向 key 都存在
  if (keysA.length !== keysB.length) return false
  if (!keysA.every(k => keysB.includes(k))) return false

  return keysA.every((k) => equals((a as any)[k], (b as any)[k]))
}

export default equals
