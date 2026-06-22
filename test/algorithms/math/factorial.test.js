const assert = require('assert');
const { factorial } = require('../../../src/algorithms/math');

describe('Factorial Algorithm', () => {
  it('should calculate factorial for 0 and 1', () => {
    assert.strictEqual(factorial(0), 1);
    assert.strictEqual(factorial(1), 1);
  });

  it('should calculate factorial for positive numbers', () => {
    assert.strictEqual(factorial(5), 120);
    assert.strictEqual(factorial(4), 24);
  });

  it('should throw an error for negative numbers', () => {
    assert.throws(() => factorial(-1), /Factorial is not defined for negative numbers./);
  });
});