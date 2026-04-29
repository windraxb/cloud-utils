/**
 * 基于给定的键返回嵌套JSON对象中的目标值
 *
 * {@link https://30secondsofcode.org/object#dig}
 * @param obj
 * @param target
 * @returns {any}
 * @example
 *
 * const data = {
 *  level1: {
 *    level2: {
 *      level3: 'some data'
 *    }
 *  }
 * };
 * dig(data, 'level3');
 * // => 'some data'
 * dig(data, 'level4');
 * // => undefined
 */
// 修复 #20：递归前加 null 守卫
function dig (obj: object, target: string): any {
  if (obj === null || obj === undefined) return undefined

  if (target in obj) {
    return (obj as any)[target]
  }
  return Object.values(obj).reduce((acc: any, val: any) => {
    if (acc !== undefined) return acc
    // 修复 #20：递归前检查 val 不为 null
    if (val !== null && typeof val === 'object') return dig(val, target)
  }, undefined)
}

export default dig
