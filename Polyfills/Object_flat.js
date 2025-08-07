const obj = {
  a: 1,
  b: 3,
  p: {
    e: 4,
    o: {
      d: ['1', '2', '3']
    }
  }
}


function flattenObj(obj, parent) {
  let finalObj = {}
  const generateFlat = (obj, parent) => {
    for (const key in obj) {
      const newKey = parent + key
      const value = obj[key]
      if (typeof value === 'object') {
        generateFlat(value, newKey + ".")
      } else {
        finalObj[newKey] = value
      }
    }
  }
  generateFlat(obj, parent)
  console.log(finalObj)
}

flattenObj(obj, '')