/* eslint-env mocha */
const BogoSort = require('../../../src').algorithms.sort.BogoSort;
const assert = require('assert');

describe('Bogo Sort', () => {
  it('should have no data when empty initialization', () => {
    const inst = new BogoSort();

    assert.equal(inst.size, 0);
    assert.deepEqual(inst.unsortedList, []);
    assert.deepEqual(inst.sortedList, []);
    assert.equal(inst.attempts, 0);
  });

  it('should keep sorted array', () => {
    const inst = new BogoSort([1, 2, 3]);

    assert.equal(inst.size, 3);
    assert.deepEqual(inst.sortedList, [1, 2, 3]);
    assert.equal(inst.toString(), '1, 2, 3');
  });

  it('should sort by shuffling', () => {
    const inst = new BogoSort([2, 1], (a, b) => a < b, 10, () => 0);

    assert.deepEqual(inst.unsortedList, [2, 1]);
    assert.deepEqual(inst.sortedList, [1, 2]);
    assert.equal(inst.attempts, 1);
  });

  it('should support descending order', () => {
    const inst = new BogoSort([1, 2], (a, b) => a > b, 10, () => 0);

    assert.deepEqual(inst.sortedList, [2, 1]);
  });

  it('should throw error when max attempts are exceeded', () => {
    assert.throws(() => new BogoSort([2, 1], (a, b) => a < b, 0), Error);
  });
});
