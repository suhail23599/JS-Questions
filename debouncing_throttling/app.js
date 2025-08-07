const ele = document.querySelector('.input')

function callApi (data) {
  console.log('fetching data...', data)
}

ele.addEventListener('input', () => {
  // useThrottle()
  betterFunction('hey')
})

const betterFunction = debounce(callApi, 1000)

function debounce (func, delay) {
  let timer
  return function (...args) {
    if (timer) {
      clearTimeout(timer)
    }
    timer = setTimeout(() => {
      func.apply(this, args)
    }, delay)
  }
}

// function debounce (cb, d) {
//   let timer
//   return function () {
//     if (timer) {
//       clearTimeout(timer)
//     }
//     timer = setTimeout(() => {
//       cb()
//     },d)
//   }
// }

function myThrottle (cb, d) {
  let isThrottled = false
  return function (...args) {
    if (!isThrottled) {
      cb()
      isThrottled = true
      setTimeout(() => {
        isThrottled = false
      },d)
    }
  }
}

// const useThrottle = myThrottle(callApi, 5000)