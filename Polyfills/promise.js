
function MyPromise (executor) {
  let onResolve
  let onReject
  let result
  let isCalled = false
  let isFulfilled = false
  let isRejected = false
  function resolve (value) {
    isFulfilled = true
    result = value
    if (typeof onResolve === 'function') {
      onResolve(result)
      isCalled = true
    }
  }
  function reject (value) {
    isRejected = true
    result = value
    if (typeof onReject === 'function') {
      onReject(result)
      isCalled = true
    }
  }
  this.then = function (cb) {
    onResolve = cb
    if (isFulfilled && !isCalled) {
      onResolve(result)
    }
    return this
  }
  this.catch = function (cb) {
    onReject = cb
    if (isRejected && !isCalled) {
      onReject(result)
    }
    return this
  }
  executor(resolve, reject)
}

const promise = new MyPromise(function (resolve, reject) {
  setTimeout(() => {
    resolve(2)
  }, 200)
})

promise.then((res) => {
  console.log(res)
}).catch((err) => {
  console.log(err)
})

MyPromise.resolve = function (value) {
  return new MyPromise(function (resolve, reject) {
    resolve(value)
  })
}

MyPromise.resolve(10).then((res) => {
  console.log(res)
})


// promise.all

const promise1 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve('value 1')
  }, 100)
})

const promise2 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve('value 2')
  }, 100)
})

const promise3 = new Promise((resolve, reject) => {
  setTimeout(() => {
    reject('value 3')
  }, 100)
})

Promise.allPolyFill = (promises) => {
  return new Promise((resolve, reject) => {
    let pending = promises.length
    let result = []
    promises.forEach((promise, index) => {
      Promise.resolve(promise).then((res) => {
        result[index] = res
        pending--
        if (pending === 0) {
          resolve(result)
        }
      }).catch((err) => {
        reject(err)
      })
    })
  })
}

Promise.allPolyFill([promise1, promise2, promise3]).then((resp)=> {
  console.log(resp)
}).catch((err) => {
  console.log(err)
})