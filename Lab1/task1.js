'use strict';

const fn = () => {
  console.log('До оголошення:', x);
  var x = 'Привіт';
  console.log('Після оголошення:', x);
};

fn();

module.exports = { fn };
