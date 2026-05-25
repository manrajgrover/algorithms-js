/* eslint-env mocha */
const AVLTree = require('../../src').datastructures.AVLTree;
const assert = require('assert');

describe('AVL Tree', () => {
  it('should be empty when initialized', () => {
    const inst = new AVLTree();

    assert(inst.isEmpty());
    assert.equal(inst.size, 0);
    assert.equal(inst.height, 0);
  });

  it('should rotate left-left and keep sorted order', () => {
    const inst = new AVLTree([30, 20, 10]);

    assert.equal(inst.root.value, 20);
    assert.equal(inst.height, 2);
    assert.deepStrictEqual(inst.inOrder(), [10, 20, 30]);
  });

  it('should rotate left-right and search values', () => {
    const inst = new AVLTree([30, 10, 20]);

    assert.equal(inst.root.value, 20);
    assert(inst.contains(10));
    assert(!inst.contains(40));
  });

  it('should remove values and stay balanced', () => {
    const inst = new AVLTree([10, 20, 30, 40, 50, 25]);

    inst.remove(40);
    inst.remove(10);

    assert.deepStrictEqual(inst.inOrder(), [20, 25, 30, 50]);
    assert.equal(inst.size, 4);
    assert(inst.height <= 3);
  });
});
