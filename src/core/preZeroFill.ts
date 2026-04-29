/**
 * 对整数进行前置补0
 *
 * @param num 数值
 * @param size 要补0的位数
 * @returns {string}
 * @example
 *
 * preZeroFill(12, 3);
 * // => 012
 */
// 修复 #17：负数单独处理符号位
function preZeroFill (num: number, size: number): string {
  const isNegative = num < 0
  const absNum = Math.abs(num)

  if (absNum >= Math.pow(10, size)) {
    return num.toString()
  } else {
    const _str = Array(size + 1).join('0') + absNum
    const result = _str.slice(_str.length - size)
    return isNegative ? '-' + result : result
  }
}

export default preZeroFill
