// Thumb rule: no of arguments = no.of nested function 



function multiplyByTwo (x) {
  return function calc (y) {
    console.log(x*y, 'multiplying')
  }
}

let multiply = multiplyByTwo(2)
multiply(3)


// Type: 1

function curry () {
  let total = 0
  return function calc (num) {
    total = total + num
    return total
  }
}

let sum = curry()
console.log(sum(5), 'type-1') // 5
console.log(sum(6), 'type-2') // 11, because previous value is stored in memory.

// Type-2: sum2(5)(5)(5)() -> 15

function sum2 (...args) {
  let storage = args
  if (args.length === 0) {
    return 0
  } else {
    const temp = function(...args2) {
      storage.push(...args)
      if (args2.length === 0) {
        return storage.reduce((acc, curr) => curr + acc, 0)
      } else  {
        return temp
      }
    }
    return temp
  }
}

let total =  sum2(5,2)(5)(5)()

// another way instead of storage variable
function add(a) {
  return function (b) {
    if (b) {
      return add(a + b)
    } else {
      return a
    }
  }
}

console.log(add(2)(3)(4)())



// Type-3: sum3(1)(2)(3)(4)(5) or sum3(1,2,3,4,5) or sum3(1,2)(3)(4)(5)

function sumF (a, b, c, d, e) {
  return a+b+c+d+e
}

function curryFun (fn) {
  let helper = (...args) => {
    if (args.length === fn.length) {
      return fn(...args)
    } else {
      let temp = (...args2) => {
        return helper(...args2, ...args)
      }
      return temp
    }
  }
  return helper
}

let curriedSum = curryFun(sum)
console.log(curriedSum(1,2,3,4,5))
console.log(curriedSum(1)(2)(3)(4)(5))

// other way

// const sum = (a, b, c, d) => a + b + c + d


// function curryFn(fn) {
//   return function curriedFn(...args) {
//     if (args.length >= fn.length) {
//       return fn(...args)
//     } else {
//       return function (...next) {
//         return curriedFn(...args, ...next)
//       }
//     }
//   }
// }

// const total = curryFn(sum)

// console.log(total(2)(3)(4)(5))


// Applications of currying
// 1. Manipulating DOM

