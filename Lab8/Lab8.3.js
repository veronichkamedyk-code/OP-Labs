'use strict';

const contract = (fn, ...types) => (...args) => {
  const argTypes = types.slice(0, -1);
  const resultType = types[types.length - 1];
  for (let i = 0; i < argTypes.length; i++) {
    const expected = argTypes[i].name.toLowerCase();
    if (typeof args[i] !== expected) {
      throw new TypeError(`Argument ${i + 1} must be ${expected}`);
    }
  }
  const result = fn(...args);
  const expected = resultType.name.toLowerCase();
  if (typeof result !== expected) {
    throw new TypeError(`Result must be ${expected}`);
  }
  return result;
};

const add = (a, b) => a + b;
const addNumbers = contract(add, Number, Number, Number);
console.log(addNumbers(2, 3));

const concat = (s1, s2) => s1 + s2;
const concatStrings = contract(concat, String, String, String);
console.log(concatStrings('Hello ', 'world!'));

module.exports = { contract };
