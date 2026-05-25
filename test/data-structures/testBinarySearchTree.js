/* eslint-env mocha */
const BinarySearchTree = require('../../src').datastructures.BinarySearchTree;
const assert = require('assert');

describe('Binary Search Tree', () => {
  it('should be empty when initialized', () => {
    const inst = new BinarySearchTree();

    assert(inst.isEmpty());
    assert.equal(inst.size, 0);
    assert.equal(inst.min(), null);
    assert.equal(inst.max(), null);
  });

  it('should insert and search values', () => {
    const inst = new BinarySearchTree([50, 30, 70, 20, 40, 60, 80]);

    assert.equal(inst.size, 7);
    assert.deepStrictEqual(inst.inOrder(), [20, 30, 40, 50, 60, 70, 80]);
    assert.deepStrictEqual(inst.preOrder(), [50, 30, 20, 40, 70, 60, 80]);
    assert(inst.contains(60));
    assert(!inst.contains(90));
    assert.equal(inst.min(), 20);
    assert.equal(inst.max(), 80);
  });

  it('should ignore duplicate inserts', () => {
    const inst = new BinarySearchTree([2, 1, 3]);

    inst.insert(2);

    assert.equal(inst.size, 3);
    assert.deepStrictEqual(inst.inOrder(), [1, 2, 3]);
  });

  it('should remove values', () => {
    const inst = new BinarySearchTree([50, 30, 70, 20, 40, 60, 80]);

    inst.remove(20);
    assert.deepStrictEqual(inst.inOrder(), [30, 40, 50, 60, 70, 80]);

    inst.remove(30);
    assert.deepStrictEqual(inst.inOrder(), [40, 50, 60, 70, 80]);

    inst.remove(50);
    assert.deepStrictEqual(inst.inOrder(), [40, 60, 70, 80]);
    assert.equal(inst.size, 4);
  });
});
