const True = (x) => (y) => x;
const False = (x) => (y) => y;

//logical functions
const not = (x) => x(False)(True);
const or = (x) => (y) => x(x)(y);
const and = (x) => (y) => x(y)(x);

const zero = (f) => (x) => x;
const one = (f) => (x) => f(x);
const two = (f) => (x) => f(f(x));

const three = inc(two);
const four = inc(three);

//arthematic functions
const inc = (n) => (f) => (x) => f(n(f)(x));
const add = m => n => m(inc)(n);


//from another language:
const toInt = (x) => x((k) => k + 1)(0);
