const assert = require('assert');
const eulerTotient = require('../../../src/algorithms/math/eulerTotient');

describe('Euler\'s Totient Function', () => {
  it('should return correct phi values for small integers', () => {
    assert.strictEqual(eulerTotient(1), 1);
    assert.strictEqual(eulerTotient(2), 1);
    assert.strictEqual(eulerTotient(3), 2);
    assert.strictEqual(eulerTotient(4), 2);
    assert.strictEqual(eulerTotient(5), 4);
    assert.strictEqual(eulerTotient(6), 2);
    assert.strictEqual(eulerTotient(9), 6);
    assert.strictEqual(eulerTotient(10), 4);
  });

  it('should return correct phi values for prime numbers (p - 1)', () => {
    assert.strictEqual(eulerTotient(13), 12);
    assert.strictEqual(eulerTotient(29), 28);
    assert.strictEqual(eulerTotient(97), 96);
  });

  it('should throw error for invalid inputs', () => {
    assert.throws(() => eulerTotient(0), TypeError);
    assert.throws(() => eulerTotient(-5), TypeError);
    assert.throws(() => eulerTotient(3.14), TypeError);
  });
});