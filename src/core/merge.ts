/**
 * 从两个或多个对象的组合中创建一个新对象
 *
 * {@link https://30secondsofcode.org/object#merge}
 * @param objs
 * @returns {any}
 * @example
 *
 * merge(
 {
  a: [{ x: 2 }, { y: 4 }],
  b: 1
},
 {
  a: { z: 3 },
  b: [2, 3],
  c: 'foo'
});
 * // => { a: [ { x: 2 }, { y: 4 }, { z: 3 } ], b: [ 1, 2, 3 ], c: 'foo' }
 */
// 修复 #30：使用 Object.prototype.hasOwnProperty.call()
function merge (...objs: object[]): Record<string, any> {
  return [...objs].reduce(
    (acc, obj) =>
      Object.keys(obj).reduce((a, k) => {
        // 修复 #30
        if (Object.prototype.hasOwnProperty.call(acc, k)) {
          (a as Record<string, any>)[k] = [].concat((acc as Record<string, any>)[k]).concat((obj as Record<string, any>)[k])
        } else {
          (a as Record<string, any>)[k] = (obj as Record<string, any>)[k]
        }
        return a
      }, {} as Record<string, any>),
    {} as Record<string, any>
  )
}

export default merge
