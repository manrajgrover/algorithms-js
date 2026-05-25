/* eslint-env mocha */
const SegmentTree = require('../../src').datastructures.SegmentTree;
const assert = require('assert');

describe('Segment Tree', () => {
  it('should be empty when initialized with no data', () => {
    const inst = new SegmentTree();

    assert(inst.isEmpty());
    assert.equal(inst.size, 0);
    assert.throws(() => inst.rangeQuery(0, 0), Error);
  });

  it('should query ranges with default sum function', () => {
    const inst = new SegmentTree([1, 3, 5, 7, 9, 11]);

    assert.equal(inst.rangeQuery(0, 5), 36);
    assert.equal(inst.rangeQuery(1, 3), 15);
    assert.equal(inst.rangeQuery(3, 1), 15);
  });

  it('should update values', () => {
    const inst = new SegmentTree([1, 3, 5, 7, 9, 11]);

    inst.update(1, 10);

    assert.equal(inst.rangeQuery(1, 3), 22);
    assert.throws(() => inst.update(6, 1), Error);
  });

  it('should support custom combine function', () => {
    const inst = new SegmentTree([1, 8, 3, 7], (a, b) => Math.max(a, b), -Infinity);

    assert.equal(inst.rangeQuery(0, 3), 8);
    assert.equal(inst.rangeQuery(2, 3), 7);
  });
});
