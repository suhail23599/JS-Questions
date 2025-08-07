"use strict"

function greet () {
  console.log(this)
}

greet()


const bfObject1 = {
  name: 'suhail',
  f1(a, b) {
    console.log(a, b, this)
  }
}
const bfObject2 = {
  name: 'raj',
  f1(a, b) {
    console.log(a, b, this)
  }
}

bfObject2.f1.call(bfObject1, 1, 2)

const wifeFunction = bfObject1.f1.bind(bfObject2, 12, 3) // always refers to bfobject2
wifeFunction()