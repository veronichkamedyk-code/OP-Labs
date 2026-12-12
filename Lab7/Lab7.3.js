'use strict';

const unique = (array) => {
  const result = [];
  for (const item of array) {
    if (!result.includes(item)) result.push(item);
  }
  return result;
};

console.log(unique([2, 1, 1, 3, 2]));
console.log(unique(['top', 'bottom', 'top', 'left']));

module.exports = { unique };
