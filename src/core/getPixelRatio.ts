/**
 * 获取设备像素比
 *
 * @returns {number}
 * @example
 *
 * // window.navigator.appVersion(5.0 (iPhone; CPU iPhone OS 9_1 like Mac OS X) AppleWebKit/601.1.46 (KHTML, like Gecko) Version/9.0 Mobile/13B143 Safari/601.1)
 * getPixelRatio();
 * // => 2
 */
// 修复 #22：添加 SSR 守卫
function getPixelRatio (): number {
  if (typeof document === 'undefined' || typeof window === 'undefined') return 1

  const canvas = document.createElement('canvas')
  if (!canvas.getContext) return 1

  const ctx = canvas.getContext('2d')
  if (!ctx) return 1

  const dpr = window.devicePixelRatio || 1
  const bsr = (ctx as any).webkitBackingStorePixelRatio ||
      (ctx as any).mozBackingStorePixelRatio ||
      (ctx as any).msBackingStorePixelRatio ||
      (ctx as any).oBackingStorePixelRatio ||
      (ctx as any).backingStorePixelRatio || 1

  return dpr / bsr
}

export default getPixelRatio
