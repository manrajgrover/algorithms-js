const factorial = require('../../../src/algorithms/math/factorial');

const assert = require('assert');

describe('Factorial', () => {
    it('should check for non-integer inputs', () => {
        assert.throws(() => factorial(1.5), TypeError);
        assert.throws(() => factorial(-1.5), TypeError);
        assert.throws(() => factorial('5'), TypeError);
    });

    it('should check for negative inputs', () => {
        assert.throws(() => factorial(-1), RangeError);
        assert.throws(() => factorial(-10), RangeError);
    });

    it('should check for factorial of 0 and 1', () => {
        assert.strictEqual(factorial(0), 1);
        assert.strictEqual(factorial(1), 1);
    });
    it('should check for factorial of positive integers', () => {
        assert.strictEqual(factorial(5), 120);
        assert.strictEqual(factorial(3), 6);
    });
});