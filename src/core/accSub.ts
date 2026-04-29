/**
 * 减法函数，用来得到精确的减法结果<br>
 * javascript的减法结果会有误差，在两个浮点数相减的时候会比较明显。这个函数返回较为精确的减法结果。
 *
 * @param arg1
 * @param arg2
 * @returns {string} arg1减去arg2的精确结果
 * @example
 *
 * accSub(0.3, 0.2)
 * // => 0.1
 */
function accSub (arg1: number, arg2: number): string {
  let r1 = 0
  let r2 = 0
  let m: number
  let n: number

  try {
    arg1.toString().split('.')[1] && (r1 = arg1.toString().split('.')[1].length)
  } catch (e) {
    console.error(e)
  }

  try {
    arg2.toString().split('.')[1] && (r2 = arg2.toString().split('.')[1].length)
  } catch (e) {
    console.error(e)
  }

  m = Math.pow(10, Math.max(r1, r2))
  n = Math.max(r1, r2)

  // 修复 #11：确保 .toFixed() 正常工作
  return ((arg1 * m - arg2 * m) / m).toFixed(n)
}

export default accSub
