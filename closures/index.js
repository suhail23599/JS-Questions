console.log('closures')
/* 
  Function bundled together with its lexical scope.(surrounding environment)
  shift+option+A - multi line command
  even when this function is executed in other scope, it has reference to its parent memory (lexical envt. )
*/

// function hello () {
//   let message = 'Good morning'
//   let c = () => {
//     console.log('hello c:' + message)
//   }
//   return c
// }

// let response = hello()
// response()

/* 
  when hello is called it is returning a function which remembers its lexical scope (message reference).
  As soon as function is executed , it is not destroying the reference.
 */

// Different case

// function hello() {
//   let message = 'Good morning'
//   let c = () => {
//     console.log('hello c:' + message)
//   }
//   message = 'Good afternoon'
//   return c
// }

// let response = hello()
// response()
/* 
  here it will print Good afternoon, because reference is being passed. and reference is changed here.
 */

function returnFunc () {
  let a = 0
  const x = () => {
    a = 1
    console.log(a)
    const y = () => {
      // a = 2
      console.log(a)
      const z = () => {
        // a = 3
        console.log(a)
      }
      z()
    }
    a = 999
    y()
  }
  a = 99
  return x
}

// let ans = returnFunc()
// ans()

// some examples

// function timerExample () {
//   for (var i=0; i<5; ++i) {
//     setTimeout(() => {
//       console.log(i)
//     }, i*1000)
//   }
// }
// timerExample()
/* 
here output will be 5 printed 5 times. it is because of closure.
i reference will have value 5 by the time setTimeout runs its callback.
This can be solved by making i as let. since let is block scoped and for every iteration it will refer to diff.
memory.
 */
// solve without using LET
// function timerExample() {
//   for (var i = 0; i < 5; ++i) {
//     let value = i
//     setTimeout(() => {
//       console.log(value)
//     }, i * 1000)
//   }
// }
// timerExample()

// solve without using third variable

function timerExample() {
  for (var i = 0; i < 5; ++i) {
    function close (value) {
      setTimeout(() => {
        console.log(value)
      }, i * 1000)
    }
    close(i)
  }
}
// timerExample()


function outer () {
  // var a = 10
  function inner () {
    console.log(a)
  }
  return inner
}
// let a = 100
console.log(outer()())

// Garbage collection
// having more closure result in variables not getting garbage collected, but some modern browsers and engine,
// make some variables garbage collected if its not in use in function which forms closure.


function hi () {
  let a = 10
  let z = 20 // z is here garbage collected when function runs, even though below function forms a closure.
  return function () {
    console.log(a)
  }
}

let resp1 = hi()

