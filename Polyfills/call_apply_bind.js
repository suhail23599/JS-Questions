const car1 = {
  name: 'Hero'
}


function carDetails(count, hello) {
  console.log(this.name, count)
}

Function.prototype.myCall = function (context, ...args) {
  console.log(args)
  if (typeof this !== 'function') {
    throw new Error('It is not a function')
  }
  context.fn = this
  context.fn(...args)
}

carDetails.myCall(car1, 2, 3)

Function.prototype.myBind = function (context, ...args) {
  context.fn = this
  return function (...newArgs) {
    return context.fn(...args, ...newArgs)
  }
}

const newFun = carDetails.myBind(car1, 2)
console.log(newFun(2, 3, 4))

