/**
 * 获取某年有多少天
 *
 * @param time
 * @returns {number}
 * @example
 *
 * getYearOfDay('2014')
 * => 365
 */
import getMonthOfDay from './getMonthOfDay'

function getFirstDayOfYear (time: string | Date): string {
  const year = new Date(time).getFullYear()
  return year + '-01-01 00:00:00'
}

function getLastDayOfYear (time: string | Date): string {
  const year = new Date(time).getFullYear()
  const dateString = year + '-12-01 00:00:00'
  const endDay = getMonthOfDay(dateString)
  return year + '-12-' + endDay + ' 23:59:59'
}

function getYearOfDay (time: string | Date): number {
  const firstDayYear = getFirstDayOfYear(time)
  const lastDayYear = getLastDayOfYear(time)
  const numSecond = (new Date(lastDayYear).getTime() - new Date(firstDayYear).getTime()) / 1000
  return Math.ceil(numSecond / (24 * 3600))
}

export default getYearOfDay
