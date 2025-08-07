// Write a function to deep clone an object, considering nested objects and arrays.
// function deepClone (obj) {
//   const newObj = JSON.parse(JSON.stringify(obj))
//   return newObj
// }

// const obj = {
//   a: {
//     b: 3,
//     c: {
//       d: 2
//     }
//   }
// }

// const result = deepClone(obj)
// result.test = 2
// console.log(obj)

// creating event emitter

// class Emitter {
//   constructor () {
//     this.eventMap = new Map()
//   }
//   on (event, callback) {
//     if(!this.eventMap.has(event)) {
//       this.eventMap.set(event, [])
//     }
//     this.eventMap.get(event).push(callback)
//   }
//   emit (event, ...args) {
//     if(this.eventMap.has(event)) {
//       const cbs = this.eventMap.get(event)
//       cbs.forEach((cb) => {
//         console.log(args)
//         cb(args)
//       })
//     }
//   }
//   off (event, callback) {
//     if(this.eventMap.has(event)) {
//       const cbs = this.eventMap.get(event).filter(cb => cb != callback)
//       this.eventMap.set(event, cbs)
//     }
//   }
// }

// const emitter = new Emitter()

// const greet = (msg) => console.log(msg)
// emitter.on('hello', greet)
// emitter.emit('hello', 'world', 'h')

// Implement a function in JavaScript that takes a list of async functions as input and a callback function and executes the async tasks in parallel that is all at once and invokes the callback after every task is executed.

const task1 = () => {
  return new Promise((resolve, reject) => {
    resolve(1)
  })
}

const task2 = () => {
  return new Promise((resolve, reject) => {
    resolve(2)
  })
}

const task3 = () => {
  return new Promise((resolve, reject) => {
    resolve(3)
  })
}

executeParallel([task1, task2, task3], (result) => {
  console.log(result)
})

function executeParallel (taskList, callback) {
  const resultList = []
  let count = 0
  taskList.forEach(task => {
    task().then((value) => {
      resultList.push(value)
      count++
      if(count >= taskList.length) {
        callback(resultList)
      }
    })
  })
}