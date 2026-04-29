/**
 * 是否为空对象
 *
 * @param val
 * @returns {boolean}
 * @example
 *
 * isEmptyObject({});
 * // => true
 */
function isEmptyObject (val: unknown): boolean {
  if (val !== Object(val)) return false
  return Object.keys(val as object).length === 0
}

export default isEmptyObject
