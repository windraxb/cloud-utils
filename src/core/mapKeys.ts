/**
 * 根据提供函数生成的键生成一个新对象
 * 使用 Object.keys(obj) 来迭代对象的键。 使用 Array.reduce() 创建一个具有相同值的新对象，并使用 fn 来映射键。
 *
 * @param obj
 * @param fn
 * @returns {any}
 * @example
 *
 * mapKeys({ a: 1, b: 2 }, (val, key) => key + val);
 * // => { a1: 1, b2: 2 }
 */
function mapKeys<T extends object, K extends string> (obj: T, fn: (val: any, key: string, obj: T) => K): Record<K, any> {
  return Object.keys(obj).reduce((acc, k) => {
    acc[fn(obj[k as keyof T], k, obj)] = obj[k as keyof T]
    return acc
  }, {} as Record<K, any>)
}

export default mapKeys
