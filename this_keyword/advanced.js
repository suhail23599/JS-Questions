
// this in callback or async method


let obj1 = {
  name: 'ajit',
  f1 () {
    setTimeout(function () {
      console.log(this)
    }, 100)
  }
}

obj1.f1()

let obj2 = {
  value: 2,
  print: function () {
    function inner () {
      console.log(this, 'inner') // prints global object
    }
    inner()
  }
}

obj2.print()


let obj3 = {
  print: () => {
    console.log(this)
  }
}