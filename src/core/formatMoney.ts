/**
 * 用符号（默认为逗号）格式化金钱
 *
 * @param val
 * @param symbol 默认`,`
 * @returns {string}
 * @example
 *
 * formatMoney('1234567890');
 * // => 1,234,567,890
 */
function formatMoney (val: string, symbol = ','): string {
  if (typeof val !== 'string') throw new TypeError('数据类型必须是 string')

  // 修复 #14：只对整数部分加千分位分隔符，支持负数和小数
  const parts = val.split('.')
  const integerPart = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, symbol)
  return parts.length > 1 ? integerPart + '.' + parts[1] : integerPart
}

export default formatMoney
