// Implement a function in JavaScript that retries promises N number of times with a delay between each call.

function fetchWithRetry (fetcher, maxRetry) {
  return new Promise ((resolve, reject) => {
    let retries = 0
    const caller = fetcher().then((data) => {
      resolve(data)
    }).catch((err) => {
      if (retries < maxRetry) {
        retries++
        caller()
      } else {
        reject(err)
      }
    })
    retries = 1
    caller()
  })
}

const fetcher = () => {

}
