// memoize/cache polyfill, calling fn with same params


function clumsyProduct(num1, num2) {
  for (let i=0;i< 100000; ++i) {

  }
  return (num1 * num2)
}

console.time("first call")
console.log(clumsyProduct(2, 3))
console.timeEnd("first call")
console.time("second call")
console.log(clumsyProduct(2, 3))
console.timeEnd("second call")


function memoizeProduct(fn, context) {
  let res = {}
  return function (...args) {
    let cacheArgs = JSON.stringify(args)
    if (!res[cacheArgs]) {
      res[cacheArgs] = fn.call(context || this, ...args)
    }
    return res[cacheArgs]
  }
}


const product = memoizeProduct(clumsyProduct)