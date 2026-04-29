/**
 * 得到两个时间的时间差（返回天数）
 *
 * @param startDay 开始时间戳
 * @param endDay   结束时间戳
 * @returns {number}
 * @example
 *
 * getDiffDay(1501516800000, 1504195200000);
 * // => 31
 */
function getDiffDay (startDay: number | string, endDay: number | string): number {
  startDay = Number(startDay)
  endDay = Number(endDay)
  return Math.abs(endDay - startDay) / (24 * 1000 * 3600)
}

export default getDiffDay
