/* eslint-env mocha */
const UnionFind = require('../../src').datastructures.UnionFind;
const assert = require('assert');

describe('Union Find', () => {
  it('should initialize sets from array', () => {
    const inst = new UnionFind([1, 2, 3]);

    assert.equal(inst.size, 3);
    assert.equal(inst.find(1), '1');
    assert(!inst.connected(1, 2));
  });

  it('should union sets', () => {
    const inst = new UnionFind([1, 2, 3]);

    inst.union(1, 2);
    assert(inst.connected(1, 2));
    assert(!inst.connected(1, 3));

    inst.union(2, 3);
    assert(inst.connected(1, 3));
    assert.equal(inst.size, 3);
  });

  it('should add missing elements during union', () => {
    const inst = new UnionFind();

    inst.union('a', 'b');

    assert.equal(inst.size, 2);
    assert(inst.connected('a', 'b'));
  });

  it('should throw error while finding missing element', () => {
    const inst = new UnionFind();

    assert.throws(() => inst.find(1), Error);
  });
});
