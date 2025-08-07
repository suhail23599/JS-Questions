// non-strict mode
function greet () {
  console.log(this)
}

greet()

let bfObj = {
  name: 'atul',
  greet () {
    console.log(this, 'inside greet')
  }
}
bfObj.greet() // it will print bfObj

const f1 = bfObj.greet
f1() // it will print window object, coz called w/o any object.
