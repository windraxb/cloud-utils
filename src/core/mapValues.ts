/**
 * 根据提供函数返回的值映射一个新对象
 *
 * @param obj
 * @param fn
 * @returns {any}
 * @example
 *
 * const users = {
  fred: { user: 'fred', age: 40 },
  pebbles: { user: 'pebbles', age: 1 }
};
 * mapValues(users, u => u.age);
 * // => { fred: 40, pebbles: 1 }
 */
function mapValues<T extends object, U> (obj: T, fn: (val: any, key: string, obj: T) => U): Record<keyof T, U> {
  return Object.keys(obj).reduce((acc, k) => {
    acc[k as keyof T] = fn(obj[k as keyof T], k, obj)
    return acc
  }, {} as Record<keyof T, U>)
}

export default mapValues
