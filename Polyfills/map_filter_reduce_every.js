// Polyfill for map

const arr = [1, 2, 3, 4]
const result = arr.map((item, index) => {
  return item * 2;
})

console.log(result)


Array.prototype.myMap = function (cb) {
  let newArr = []
  for (let i = 0; i < this.length; ++i) {
    newArr.push(cb(this[i], i, this))
  }
  return newArr
}

const newArr = arr.myMap((item, index, arr) => {
  return item * 2;
})

console.log(newArr)

// Polyfill for Filter
Array.prototype.myFilter = function (cb) {
  let newArr = []
  for (let i = 0; i < this.length; ++i) {
    if (cb(this[i], i, this)) {
      console.log(this[i])
      newArr.push(this[i])
    }
  }
  return newArr
}

const filterResult = arr.myFilter((item) => {
  return item > 3;
})

console.log(filterResult)

// Polyfill for reduce

Array.prototype.myReduce = function (cb, initial) {
  let acc = initial
  for (let i = 0; i < this.length; ++i) {
    acc = acc ? cb(acc, this[i], i, this) : this[i]
  }
  return acc
}

const sum = arr.reduce((acc, curr, index, arr) => {
  return acc + curr
}, 0)

console.log(sum)

// polyfill for Every
const arr2 = [2, 5, 10, 4]

Array.prototype.myEvery = function (cb) {
  for (let i = 0; i < this.length; ++i) {
    if (!cb(this[i])) {
      return false
    }
  }
  return true
}

arr2.every(x => x > 0)