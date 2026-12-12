'use strict';

const array = () => {
  const items = [];
  const get = (index) => items[index];
  get.push = (value) => {
    items.push(value);
  };
  get.pop = () => items.pop();
  return get;
};

const arr = array();
arr.push('first');
arr.push('second');
arr.push('third');

console.log(arr(0), arr(1), arr(2));
console.log(arr.pop(), arr.pop(), arr.pop(), arr.pop());

module.exports = { array };
