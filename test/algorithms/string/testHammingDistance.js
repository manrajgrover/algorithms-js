const hammingDistance = require('../../../src/algorithms/string/hamming_distance');
const assert = require('assert');

describe('Hamming Distance', () => {
  it('should find hamming distance between two strings', () => {
    const stringA = 'karolin';
    const stringB = 'kathrin';

    const distance = hammingDistance(stringA, stringB);
    assert.equal(distance, 3);
  });

  it('should throw error when strings are of different lengths', () => {
    const stringA = 'karolin';
    const stringB = 'kathrine'; 

    assert.throws(() => hammingDistance(stringA, stringB), Error);
  });
});