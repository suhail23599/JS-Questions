
const arr = [[23, 45, 6], 6, [12], [[123, 45]]]

const stack = [...arr]
const result = []

while (stack.length) {
  const ele = stack.pop()
  if (Array.isArray(ele)) {
    stack.push(...ele)
  } else {
    result.push(ele)
  }
}

console.log(result.reverse())