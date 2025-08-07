

function once(fn) {
  let ran
  return function () {
    if (fn) {
      ran = fn.apply(this, arguments)
      fn = null
    }
    return ran
  }
}

const hello = once((a, b) => {
  console.log(a, b)
})

hello(1, 2)
hello(2, 3)