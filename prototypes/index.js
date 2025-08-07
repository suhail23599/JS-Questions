// In JavaScript, prototype inheritance(also known as prototypal inheritance) allows objects to inherit properties and methods from other objects.
// This is achieved through the prototype chain.




String.prototype.isString = function () {
  return this + "is a string"
}

let str = 'hello man'
console.log(str.isString())

// every function/object/array has a prototype object
// prototype of prototype object is Object

// __proto__ points to prototype object
// .prototype can be used with Array, Object, function.


const obj2 = {
  name: 'hello',
  city: 'lasvegas',
  getName: function () {
    console.log(this.name)
  }
}

const obj1 = {
  name: 'ded'
}

console.log(obj1.__proto__)
console.log(Object.prototype)

const arr = [3.3, 5, 5]
console.log(arr.__proto__)
console.log(Array.prototype)

let p1 = {
  fname: 'hello',
  lname: 'world',
  getFullName: function () {
    console.log(this.fname, this.lname)
  }
}

let p2 = Object.create(p1)

console.log(p2.getFullName())
