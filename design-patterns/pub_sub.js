class Events {
  constructor() {
    this.subscribeList = new Map()
    this.subscribeOnceList = new Map()
    this.subscribeAsyncList = new Map()
  }
  subscribe(name, callback) {
    if (!this.subscribeList.has(name)) {
      this.subscribeList.set(name, [callback])
    } else {
      const existingCallbacks = this.subscribeList.get(name)
      this.subscribeList.set(name, [...existingCallbacks, callback])
    }
    return {
      remove: () => {
        const exisitngCallbacks = this.subscribeList.get(name);
        const filtered = exisitngCallbacks.filter((e) => e !== callback);
        this.subscribeList.set(name, filtered);
      }
    }
  }
  subscribeOnce(name, callback) {
    if (!(this.subscribeOnceList.get(name))) {
      this.subscribeOnceList.set(name, callback)
    } else {
      const existingCallbacks = this.subscribeList.get(name)
      this.subscribeList.set(name, [...existingCallbacks, callback])
    }
  }
  publish(name, val) {
    const callBacks = this.subscribeList.get(name)
    callBacks.forEach((cb) => {
      cb(val)
    })
    const onceCallbacks = this.subscribeOnceList.get(name) || []
    onceCallbacks.forEach((cb) => {
      cb(val)
    })
    this.subscribeOnceList.set(name, [])

    // async list
    const asyncCb = this.subscribeAsyncList.get(name) || []
    console.log(asyncCb)
    asyncCb.forEach((cb) => {
      cb(val)
    })
  }
  publishAll(value) {
    this.subscribeList.forEach((val, key) => {
      const callbacks = val
      callbacks.forEach((cb) => cb(value))
    })
  }
  subscribeOnceAsync(name) {
    return new Promise((resolve, reject) => {
      const existing = this.subscribeAsyncList.get(name) || []
      this.subscribeAsyncList.set(name, [...existing, resolve])
    })
  }
}

const e = new Events()

const service1 = e.subscribe("new-user", (val) => {
  console.log("new user created service 1:", val)
})

const service2 = e.subscribe("new-user", (val) => {
  console.log("new user created service 2:", val)
})


e.publishAll("Foo")
e.subscribeOnce("add-once", (val) => {
  console.log("added", val)
})

e.subscribeOnceAsync("new-user").then(function (payload) {
  console.log(`I am invoked once ${payload}`);
});
e.publish("new-user", "Jhon")
