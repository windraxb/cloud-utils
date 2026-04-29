/**
 * 为数字加上单位：万或亿
 * @param number 输入数字.
 * @param decimalDigit 返回的小数点后最多的位数，默认为 2
 * @returns {string}  加上单位后的数字
 *
 * @example
 * addChineseUnit(1000.01)
 * // => 1000.01
 *
 * addChineseUnit(10000)
 * // => 1万
 *
 * addChineseUnit(99000)
 * // => 9.9万
 *
 * addChineseUnit(566000)
 * // => 56.6万
 *
 * addChineseUnit(5660000)
 * // => 566万
 *
 * addChineseUnit(44440000)
 * // => 4444万
 *
 * addChineseUnit(11111000)
 * // => 1111.1万
 *
 * addChineseUnit(444400000)
 * // => 4.44亿
 *
 * addChineseUnit(400000000000000000000000)
 * // => 3999.99万亿亿
 *
 * addChineseUnit(4000000000000000000000000)
 * // => 4亿亿亿
 */
function getDigit (integer: number): number {
  integer = Math.abs(integer)
  let digit = -1
  while (integer >= 1) {
    digit++
    integer = integer / 10
  }
  return digit
}

function addWan (integer: number, number: number, mutiple: number, decimalDigit: number): string | number {
  const digit = getDigit(integer)
  if (digit > 3) {
    let remainder = digit % 8
    remainder = remainder >= 5 ? 4 : remainder
    return Math.round(number / Math.pow(10, remainder + mutiple - decimalDigit)) / Math.pow(10, decimalDigit) + '万'
  } else {
    return Math.round(number / Math.pow(10, mutiple - decimalDigit)) / Math.pow(10, decimalDigit)
  }
}

function addChineseUnit (number: number, decimalDigit?: number): string {
  const digits: number = decimalDigit == null ? 2 : decimalDigit
  const integer = Math.floor(number)
  const digit = getDigit(integer)
  const unit: string[] = []
  if (digit > 3) {
    const multiple = Math.floor(digit / 8)
    if (multiple >= 1) {
      const tmp = Math.round(integer / Math.pow(10, 8 * multiple))
      unit.push(String(addWan(tmp, number, 8 * multiple, digits)))
      for (let i = 0; i < multiple; i++) {
        unit.push('亿')
      }
      return unit.join('')
    } else {
      return String(addWan(integer, number, 0, digits))
    }
  } else {
    return String(number.toFixed(digits))
  }
}

export default addChineseUnit
