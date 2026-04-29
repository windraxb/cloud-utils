/**
 * 数字金额大写转换,最多支持千亿
 *
 * @param n 数字金额
 * @returns {string}
 * @example
 *
 * changeMoneyToChinese(100111);
 * => "壹拾万零壹佰壹拾壹元整"
 *
 * changeMoneyToChinese(7.52);
 * => "柒元伍角贰分"
 *
 * changeMoneyToChinese(951434677682.00);
 * => "玖仟伍佰壹拾肆亿叁仟肆佰陆拾柒万柒仟陆佰捌拾贰元整"
 */
function changeMoneyToChinese (n: number | string): string {
  const num = +n
  if (isNaN(num)) {
    console.warn('params type error')
    return ''
  }

  // 修复 #16：长度检查只看整数部分
  const numStr = Math.abs(num).toString()
  const integerPart = numStr.split('.')[0]
  if (integerPart.length > 12) {
    throw new Error('number is too large')
  }

  const fraction = ['角', '分']
  const digit = [
    '零', '壹', '贰', '叁', '肆',
    '伍', '陆', '柒', '捌', '玖'
  ]
  const unit = [
    ['元', '万', '亿'],
    ['', '拾', '佰', '仟']
  ]
  const head = num < 0 ? '欠' : ''
  let number = Math.abs(num)
  let s = ''
  for (let i = 0; i < fraction.length; i++) {
    s += (digit[Math.floor(shiftRight(number, 1 + i)) % 10] + fraction[i]).replace(/零./, '')
  }
  s = s || '整'
  number = Math.floor(number)
  for (let i = 0; i < unit[0].length && number > 0; i++) {
    let p = ''
    for (let j = 0; j < unit[1].length && number > 0; j++) {
      p = digit[number % 10] + unit[1][j] + p
      number = Math.floor(shiftLeft(number, 1))
    }
    s = p.replace(/(零.)*零$/, '').replace(/^$/, '零') + unit[0][i] + s
  }

  return head + s.replace(/(零.)*零元/, '元')
    .replace(/(零.)+/g, '零')
    .replace(/^整$/, '零元整')
}

//  向右移位
function shiftRight (number: number, digit: number | string): number {
  digit = parseInt(digit as string, 10)
  const value = number.toString().split('e')
  return +(value[0] + 'e' + (value[1] ? (+value[1] + digit) : digit))
}

function shiftLeft (number: number, digit: number | string): number {
  digit = parseInt(digit as string, 10)
  const value = number.toString().split('e')
  return +(value[0] + 'e' + (value[1] ? (+value[1] - digit) : -digit))
}

export default changeMoneyToChinese
