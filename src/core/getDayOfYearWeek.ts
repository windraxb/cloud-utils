/**
 * 获取某个日期在这一年的第几周
 *
 * @param time
 * @returns {number}
 * @example
 *
 * getDayOfYearWeek('2014-01-10')
 * => 2
 */
import getDayOfYear from './getDayOfYear'

function getDayOfYearWeek (time: string | Date): number {
  const numDays = getDayOfYear(time)
  return Math.ceil(numDays / 7)
}

export default getDayOfYearWeek
