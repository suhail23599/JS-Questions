
function message() {
  console.log("hello");
}

function sampler(fn, n) {
  let count = 0
  return function () {
    count++
    if (count !== n) {
      return
    }
    fn()
    count = 0
  }
}

const sample = sampler(message, 4);
sample();
sample();
sample();
sample()
sample();
sample();
sample();
sample();