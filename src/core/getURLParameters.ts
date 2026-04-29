/**
 * 获取网址参数
 * @param url
 * @returns {object} 返回包含当前URL参数的对象。
 * @example
 *
 * getURLParameters('http://url.com/page?name=Adam&surname=Smith');
 * => // {name: 'Adam', surname: 'Smith'}
 */
// 修复 #18：值加 decodeURIComponent()
function getURLParameters (url: string = (typeof window !== 'undefined' ? window.location.href : '')): Record<string, string> {
  if (typeof url !== 'string') throw new TypeError('数据类型必须是 string')
  const paramsArr = url.match(/([^?=&]+)(=([^&]*))/g)
  if (!paramsArr) return {}
  return paramsArr.reduce((a, v) => {
    const key = v.slice(0, v.indexOf('='))
    const value = decodeURIComponent(v.slice(v.indexOf('=') + 1))
    a[key] = value
    return a
  }, {} as Record<string, string>)
}

export default getURLParameters
