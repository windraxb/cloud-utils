/**
 * 获取图片的base64 url
 * @param {string} url 图片url
 * @returns {Promise} 图片base64信息
 */
// 修复 #22：添加 SSR 守卫
function getImgBase64 (url: string): Promise<string> {
  if (typeof document === 'undefined' || typeof window === 'undefined') {
    return Promise.reject(new Error('getImgBase64 can only run in browser environment'))
  }

  const Img = new Image()
  let dataURL = ''
  Img.setAttribute('crossOrigin', 'anonymous')
  Img.src = url
  return new Promise((resolve) => {
    Img.onload = function () {
      const canvas = document.createElement('canvas')
      const width = Img.width
      const height = Img.height
      const ctx = canvas.getContext('2d')
      if (!ctx) {
        resolve('')
        return
      }
      const scale = 5
      ctx.scale(scale, scale)
      canvas.width = width * scale
      canvas.height = height * scale
      ctx.drawImage(Img, 0, 0, width * scale, height * scale)
      dataURL = canvas.toDataURL('image/png')
      resolve(dataURL)
    }
    Img.onerror = function () {
      resolve('')
    }
  })
}

export default getImgBase64
