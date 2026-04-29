/**
 * 深层映射对象键
 *
 * @param obj
 * @param fn
 * @returns {any}
 * @example
 *
 * const obj = {
  foo: '1',
  nested: {
    child: {
      withArray: [
        {
          grandChild: ['hello']
        }
      ]
    }
  }
};

 const upperKeysObj = deepMapKeys(obj, key => key.toUpperCase());

 // =>
 {
  "FOO":"1",
  "NESTED":{
    "CHILD":{
      "WITHARRAY":[
        {
          "GRANDCHILD":[ 'hello' ]
        }
      ]
    }
  }
}
 */
function deepMapKeys (obj: any, fn: (key: string) => string): any {
  if (Array.isArray(obj)) {
    return obj.map(val => deepMapKeys(val, fn))
  }
  if (typeof obj === 'object' && obj !== null) {
    return Object.keys(obj).reduce((acc: Record<string, any>, current) => {
      const val = obj[current]
      const newKey = fn(current)
      acc[newKey] = val !== null && typeof val === 'object' ? deepMapKeys(val, fn) : val
      return acc
    }, {})
  }
  return obj
}

export default deepMapKeys
