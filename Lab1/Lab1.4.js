'use strict';

const countTypesInArray = (arr) => {
  const counts = {};
  for (const item of arr) {
    const type = typeof item;
    counts[type] = (counts[type] || 0) + 1;
  }
  return counts;
};

const data = [true, 'hello', 5, 12, -200, false, 'word', 3.14, null, {}];
console.dir(countTypesInArray(data));

module.exports = { countTypesInArray };
