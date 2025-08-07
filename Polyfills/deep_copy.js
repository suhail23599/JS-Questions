const arr = [3, 4, 5, [34, 56], [6, 5, 6]]

function deepCopy(val) {
  if (["string", "boolean", "number"].includes(typeof val)) {
    return val
  }
  else if (Array.isArray(val)) {
    return val.map((item) => deepCopy(item))
  } else {
    return Object.keys(val).reduce((acc, key) => {
      acc[key] = deepCopy(val[key])
      return acc
    }, {})
  }
}

const obj1 = {
  play: 3,
  e: {
    f: 4
  },
  a: {
    b: {
      c: 2
    }
  },
}

let brr = deepCopy(obj1)
brr.fr = 2
console.log(brr)
console.log(obj1)