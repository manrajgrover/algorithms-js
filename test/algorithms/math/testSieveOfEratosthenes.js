/* eslint-env mocha */
const sieveOfEratosthenes = require('../../../src').algorithms.math.sieveOfEratosthenes;
const assert = require('assert');

describe('Sieve of Eratosthenes', () => {
  it('should return no primes below 2', () => {
    assert.deepStrictEqual(sieveOfEratosthenes(), []);
    assert.deepStrictEqual(sieveOfEratosthenes(1), []);
  });

  it('should return prime numbers up to limit', () => {
    assert.deepStrictEqual(sieveOfEratosthenes(30), [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]);
  });

  it('should floor decimal limits', () => {
    assert.deepStrictEqual(sieveOfEratosthenes(10.8), [2, 3, 5, 7]);
  });
});
