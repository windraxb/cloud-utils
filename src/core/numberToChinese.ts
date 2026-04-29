/**
 * 数字转换成中文的大写数字
 *
 * @param num
 * @returns {string}
 * @example
 *
 * numberToChinese(10001010);
 * => "一千万一千一十"
 */
function numberToChinese (num: number | string): string {
  const AA = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十']
  const BB = ['', '十', '百', '千', '万', '亿', '点', '']
  const numStr = ('' + num).replace(/(^0*)/g, '').split('.')
  let k = 0
  let re = ''
  for (let i = numStr[0].length - 1; i >= 0; i--) {
    switch (k) {
      case 0:
        re = BB[7] + re
        break
      case 4:
        // 修复 #1：//d 改为 \\d
        if (!new RegExp('0{4}\\d{' + (numStr[0].length - i - 1) + '}$')
          .test(numStr[0])) { re = BB[4] + re }
        break
      case 8:
        re = BB[5] + re
        BB[7] = BB[5]
        k = 0
        break
    }
    if (k % 4 === 2 && +numStr[0].charAt(i + 2) !== 0 && +numStr[0].charAt(i + 1) === 0) { re = AA[0] + re }
    if (+numStr[0].charAt(i) !== 0) { re = AA[+numStr[0].charAt(i)] + BB[k % 4] + re }
    k++
  }

  if (numStr.length > 1) {
    // 加上小数部分(如果有小数部分)
    re += BB[6]
    for (let i = 0; i < numStr[1].length; i++) { re += AA[+numStr[1].charAt(i)] }
  }
  if (re === '一十') { re = '十' }
  if (re.match(/^一/) && re.length === 3) { re = re.replace('一', '') }
  return re
}

export default numberToChinese
