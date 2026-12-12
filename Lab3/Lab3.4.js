'use strict';

const methods = (iface) => {
  const result = [];
  for (const key in iface) {
    const value = iface[key];
    if (typeof value === 'function') {
      result.push([key, value.length]);
    }
  }
  return result;
};

const iface = {
  m1: (x) => [x],
  m2: (x, y) => [x, y],
  m3(x, y, z) {
    return [x, y, z];
  },
};
console.log(methods(iface));

module.exports = { methods };
