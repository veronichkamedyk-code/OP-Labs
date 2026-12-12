'use strict';

const compose = (...fns) => {
  const listeners = [];
  const composed = (x) => {
    let value = x;
    try {
      for (let i = fns.length - 1; i >= 0; i--) {
        value = fns[i](value);
      }
    } catch (error) {
      for (const listener of listeners) listener(error);
      return undefined;
    }
    return value;
  };
  composed.on = (event, listener) => {
    if (event === 'error') listeners.push(listener);
  };
  return composed;
};

const inc = (x) => ++x;
const twice = (x) => x * 2;
const cube = (x) => x ** 3;
const fail = (x) => {
  throw new Error(`fail(${x}) failed`);
};

console.log(compose(inc, twice, cube)(5));

const f = compose(inc, fail, cube);
f.on('error', (e) => console.log('Error caught:', e.message));
console.log(f(5));

module.exports = { compose };
