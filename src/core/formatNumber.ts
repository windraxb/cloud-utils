/**
 * 格式化数字、金额、千分位、保留几位小数、舍入舍去
 *
 * @param number 要格式化的数字
 * @param decimals 保留几位小数
 * @param decPoint 小数点符号
 * @param thousandsSep 千分位符号
 * @param roundTag 舍入参数，默认 'ceil' 向上取,'floor'向下取,'round' 四舍五入
 * @returns {string}
 * @example
 *
 * formatNumber(2, 2, '.', ',');
 * // => 2.00
 */

function formatNumber (number: number | string, decimals = 2, decPoint = '.', thousandsSep = ',', roundTag: 'ceil' | 'floor' | 'round' = 'ceil'): string {
  number = (number + '').replace(/[^0-9+-Ee.]/g, '')
  const n = !isFinite(+number) ? 0 : +number
  const prec = !isFinite(+decimals) ? 0 : Math.abs(decimals)
  const sep = thousandsSep || ','
  const dec = decPoint || '.'
  const re = /(-?\d+)(\d{3})/
  let s = ''
  const toFixedFix = function (n: number, prec: number): string {
    const k = Math.pow(10, prec)
    return '' + parseFloat(Math[roundTag](parseFloat((n * k).toFixed(prec * 2))).toFixed(prec * 2)) / k
  }
  const sParts: string[] = (prec ? toFixedFix(n, prec) : '' + Math.round(n)).split('.')
  s = sParts[0]
  let decimalPart = sParts[1] || ''
  while (re.test(s)) {
    s = s.replace(re, '$1' + sep + '$2')
  }
  if (decimalPart.length < prec) {
    decimalPart += new Array(prec - decimalPart.length + 1).join('0')
  }
  return decimalPart ? s + dec + decimalPart : s
}

export default formatNumber
