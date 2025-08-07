// Create a pipe function that takes a series of functions and executes them
// from left to right on an input value.

const add5 = (x) => x + 5
const multiply2 = (x) => x * 2
const subtract3 = (x) => x - 3

const pipe = (...fns) => {
  return function (x) {
    return fns.reduceRight((acc, curr) => curr(acc), x)
  }
}

const result = pipe(add5, multiply2, subtract3)(10)
console.log(result, 'result')
