import hasClass from './hasClass'

/**
 * dom操作，元素添加某个class
 * @param el  HTML元素
 * @param cls class名称
 * @example
 *
 * <div class="box flex"></div>
 * addClass(document.querySelector('.box'), 'flex1');
 * // => <div class="box flex flex1"></div>
 */
function addClass (el: HTMLElement | { className: string; classList?: DOMTokenList } | null, cls: string): void {
  if (!el) return
  let curClass = el.className
  const classes = (cls || '').split(' ')

  for (let i = 0, length = classes.length; i < length; i++) {
    const clsName = classes[i]
    if (!clsName) continue

    if (el.classList) {
      el.classList.add(clsName)
    } else {
      if (!hasClass(el, clsName)) {
        curClass += ' ' + clsName
      }
    }
  }

  if (!el.classList) {
    el.className = curClass
  }
}

export default addClass
