/**
 * 乘法函数，用来得到精确的乘法结果<br>
 * javascript的乘法结果会由误差，在两个浮点数相乘的时候会比较明显。这个函数返回较为精确的乘法结果
 *
 * @param arg1
 * @param arg2
 * @returns {number}  arg1乘arg2的精确结果
 * @example
 *
 * accMul(0.222, 0.3333)
 * // => 0.0739926
 */
// 辅助函数：计算小数位数
function countDecimals (num: number | string): number {
  const str = String(num)
  if (str.indexOf('.') === -1) return 0
  return str.split('.')[1].length
}

function accMul (arg1: number, arg2: number): number {
  // 修复 #4：处理科学计数法输入
  const m = countDecimals(arg1) + countDecimals(arg2)
  const s1 = arg1.toString()
  const s2 = arg2.toString()

  return Number(s1.replace('.', '')) * Number(s2.replace('.', '')) / Math.pow(10, m)
}

export default accMul
