/**
 * 获取浏览器的类型和版本号
 *
 * @returns {{type: string, version: string}}
 * @example
 *
 * getBrowser();
 * // => {type: "chrome", version: "60.0.3112.101"}
 */
// 修复 #22：添加 SSR 守卫
function getBrowser (): { type: string; version: string } {
  if (typeof navigator === 'undefined') {
    return { type: 'UNKNOW', version: 'UNKNOW' }
  }

  const ua = navigator.userAgent.toLowerCase()
  let type = 'UNKNOW'
  let v: RegExpExecArray | null = null
  const check = function (regex: RegExp): boolean {
    return regex.test(ua)
  }

  if (check(/msie/) && !check(/opera/)) {
    type = 'ie'
    v = /msie[/|\s]*([\d+?.?]+)/.exec(ua)
  } else if ((!check(/webkit/) && check(/gecko/) && check(/firefox/)) && !check(/opera/)) {
    type = 'firefox'
    v = /firefox[/|\s]*([\d+?.?]+)/.exec(ua)
  } else if (check(/\bchrome\b/)) {
    type = 'chrome'
    v = /chrome[/|\s]*([\d+?.?]+)/.exec(ua)
  } else if (check(/applewebkit/) && check(/safari/)) {
    type = 'safari'
    v = /version[/|\s]*([\d+?.?]+)/.exec(ua)
  } else if (check(/opera/)) {
    type = 'opera'
    v = /version[/|\s]*([\d+?.?]+)/.exec(ua) || /opera[/|\s]*([\d+?.?]+)/.exec(ua)
  }

  return {
    type: type,
    version: (v && v[1]) ? v[1] : 'UNKNOW'
  }
}

export default getBrowser
