
const ele = document.querySelector('.input')
let timeout = null
let throttled = false

ele.addEventListener('input', () => {
  // debounce()
  throttledApiCall()
})

function debounce () {
  clearTimeout(timeout)
  timeout = setTimeout(() => {
    callApi()
  }, 300)
}

function callApi () {
  console.log('calling api')
}
function throttle () {
  if (!throttled) {
    throttled = true
    callApi()
    timeout = setTimeout(() => {
      throttled = false
    }, 5000)
  }
}

const throttledApiCall = throttle(callApi, 5000)