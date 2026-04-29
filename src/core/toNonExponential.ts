/**
 * 科学计数法转化为数值字符串形式
 *
 * @param num
 * @returns {string}
 * @example
 *
 * toNonExponential(3.3e-7);
 * => // "0.00000033"
 *
 * toNonExponential(3e-7);
 * => // "0.0000003"
 *
 * toNonExponential(1.401e10);
 * => // "14010000000"
 *
 * toNonExponential(0.0004);
 * => // "0.0004"
 */
function toNonExponential (num: number): string {
  if (typeof num !== 'number') throw new TypeError('数据类型必须是 number')

  // 修复 #13：NaN/Infinity 输入抛 TypeError
  if (!isFinite(num)) {
    throw new TypeError('Input must be a finite number')
  }

  const m = num.toExponential().match(/\d(?:\.(\d*))?e([+-]\d+)/)
  if (!m) throw new TypeError('Invalid number format')

  return num.toFixed(Math.max(0, (m[1] || '').length - +m[2]))
}

export default toNonExponential
