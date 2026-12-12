'use strict';

const sum = (...args) => {
  let result = 0;
  for (const value of args) {
    result += value;
  }
  return result;
};

console.log(sum(10, -1, -1, -1));

module.exports = { sum };
