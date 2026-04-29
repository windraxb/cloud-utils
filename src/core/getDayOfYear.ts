/**
 * 获取某个日期是当年中的第几天
 *
 * @param time
 * @returns {number}
 * @example
 *
 * getDayOfYear('2014-01-10')
 * => 10
 */
function getFirstDayOfYear (time: string | Date): string {
  const year = new Date(time).getFullYear()
  return year + '-01-01 00:00:00'
}

function getDayOfYear (time: string | Date): number {
  const firstDayYear = getFirstDayOfYear(time)
  const numSecond = (new Date(time).getTime() - new Date(firstDayYear).getTime()) / 1000
  return Math.ceil(numSecond / (24 * 3600))
}

export default getDayOfYear
