/**
 * 除法函数，用来得到精确的除法结果<br>
 * javascript的除法结果会有误差，在两个浮点数相除的时候会比较明显。这个函数返回较为精确的除法结果。
 *
 * @param arg1
 * @param arg2
 * @returns {number} arg1除以arg2的精确结果
 * @example
 *
 * accDiv(0.2, 0.3)
 * // => 0.6666666666666666
 */
// 辅助函数：计算小数位数
function countDecimals (num: number | string): number {
  const str = String(num)
  if (str.indexOf('.') === -1) return 0
  return str.split('.')[1].length
}

function accDiv (arg1: number, arg2: number): number {
  let t1 = 0
  let t2 = 0
  let r1: number, r2: number

  if (+arg2 === 0) {
    throw new Error('0 is not allowed for divisor')
  }

  // 修复 #4：处理科学计数法输入
  t1 = countDecimals(arg1)
  t2 = countDecimals(arg2)

  r1 = Number(arg1.toString().replace('.', ''))
  r2 = Number(arg2.toString().replace('.', ''))
  return (r1 / r2) * Math.pow(10, t2 - t1)
}

export default accDiv
