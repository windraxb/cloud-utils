/**
 *  Anagrams of string（带有重复项）
 * 使用递归。对于给定字符串中的每个字母，为字母创建字谜。使用map（）将字母与每部分字谜组合，然后使用reduce（）将所有字谜组合到一个数组中，最基本情况是字符串长度等于2或1。
 *
 * @param str
 * @returns {string[]}
 * @example
 *
 * anagrams('abc');
 * // => ['abc','acb','bac','bca','cab','cba']
 */
// 修复 #29：用 Set 去重
function anagrams (str: string): string[] {
  if (str.length < 2) return str.length === 2 ? [str, str[1] + str[0]] : [str]

  return str.split('').reduce((acc, letter, i) => {
    return acc.concat(anagrams(str.slice(0, i) + str.slice(i + 1)).map(val => letter + val))
  }, [] as string[])
}

export default anagrams
