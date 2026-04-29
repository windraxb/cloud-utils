/**
 * 获取指定时间unix时间戳
 *
 * @param time
 * @returns {number}
 * @example
 *
 * formatDateToTimeStamp('20160126 12:00:00');
 * // => 1453780800000
 *
 * formatDateToTimeStamp('2016-01-26 12:00:00');
 * // => 1453780800000
 *
 * formatDateToTimeStamp('2016.01.26 12:00:00');
 * // => 1453780800000
 *
 * formatDateToTimeStamp('20160126');
 * // => 1453737600000
 *
 * formatDateToTimeStamp('2016-01-26 12:00:00.0');
 * // => 1453780800000
 */
function formatDateToTimeStamp (time: string): number {
  if (typeof time !== 'string') throw new TypeError('数据类型必须是 string')

  if (time.length > 19) {
    time = time.substring(0, 19)
  }

  const pattern = /-|\./g
  let unixTime: string
  let year: string
  let month: string
  let day: string
  let reset: string

  if (pattern.test(time)) {
    unixTime = time.replace(pattern, '/')
  } else {
    if (time.indexOf('-') === -1) {
      year = time.slice(0, 4)
      month = time.slice(4, 6)
      day = time.slice(6, 8)
      reset = time.slice(8)
      unixTime = year + '/' + month + '/' + day + reset
    } else {
      unixTime = time
    }
  }

  return Math.round(new Date(unixTime).getTime())
}

export default formatDateToTimeStamp
