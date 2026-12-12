'use strict';

const ipToInt = (ip = '127.0.0.1') =>
  ip.split('.').reduce((res, byte) => (res << 8) + parseInt(byte, 10), 0);

console.log(ipToInt('10.0.0.1'));
console.log(ipToInt());

module.exports = { ipToInt };
