class MyPromise {
  constructor(fn) {
    this.res = function (value) {
      this.value = value;
    };
    this.rej = function (value) {
      this.value = value;
    };
    fn(this.res, this.rej);
  }

  then(cb) {
    const value = this.value;
    return new MyPromise((res) => res(cb(value)));
  }
}

const p1 = new Promise((resolve, reject) => {
  resolve(9).then((x) => console.log(x));
}).resolve(10);