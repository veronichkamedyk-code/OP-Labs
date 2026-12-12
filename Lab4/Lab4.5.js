'use strict';

const sum = (...args) => args.reduce((acc, value) => acc + value, 0);

console.log(sum(1, 2, 3));

module.exports = { sum };
