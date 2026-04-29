/**
 * 字节转换为B，KB，MB
 * @param bytes
 * @returns {string}
 * @example
 *
 * bytesToSize(10000)
 * // => 9.8 KB
 */
// 修复 #2：支持 GB+ 级别
function bytesToSize (bytes: number): string {
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB', 'PB']
  if (bytes === 0) return 'n/a'
  const i = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), sizes.length - 1)
  return (bytes / Math.pow(1024, i)).toFixed(1) + ' ' + sizes[i]
}

export default bytesToSize
