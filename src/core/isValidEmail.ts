/**
 * 是否为有效的邮箱地址<br>
 * 名称允许汉字、字母、数字，域名只允许英文域名<br>
 * 中文如：杨元庆001Abc@lenovo.com.cn
 *
 * @param val
 * @returns {boolean}
 * @example
 *
 * isValidEmail('123456@qq.com');
 * // => true
 */
// 修复 #26：local part 允许 . + - _
export default function isValidEmail (val: string): boolean {
  const reg = /^[A-Za-z0-9\u4e00-\u9fa5._+\-]+@[a-zA-Z0-9._+\-]+(\.[a-zA-Z0-9._+\-]+)*\.[a-zA-Z]{2,}$/i

  return reg.test(val)
}
