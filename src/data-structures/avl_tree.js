class Node {
  constructor(value) {
    this._value = value;
    this._left = null;
    this._right = null;
    this._height = 1;
  }

  get value() {
    return this._value;
  }

  set value(value) {
    this._value = value;
  }

  get left() {
    return this._left;
  }

  set left(node) {
    this._left = node;
  }

  get right() {
    return this._right;
  }

  set right(node) {
    this._right = node;
  }

  get height() {
    return this._height;
  }

  set height(height) {
    this._height = height;
  }
}

/**
 * Class for AVL Tree
 */
class AVLTree {
  constructor(data = [], compareFunc = (a, b) => a < b) {
    /** @private */
    this._root = null;
    /** @private */
    this._size = 0;
    /** @private */
    this._compareFunc = compareFunc;

    data.forEach(value => this.insert(value));
  }

  /**
   * Get root node
   * @return {Node} Root node
   * @public
   */
  get root() {
    return this._root;
  }

  /**
   * Get size of tree
   * @return {Number} Number of nodes
   * @public
   */
  get size() {
    return this._size;
  }

  /**
   * Get tree height
   * @return {Number} Height of tree
   * @public
   */
  get height() {
    return this._height(this._root);
  }

  /**
   * Check if tree is empty
   * @return {Boolean} True if empty else false
   * @public
   */
  isEmpty() {
    return this._size === 0;
  }

  /**
   * Get height for a node
   * @param  {Node}   node Node to check
   * @return {Number}      Node height
   * @private
   */
  _height(node) {
    return node === null ? 0 : node.height;
  }

  /**
   * Checks equality using the tree comparator
   * @param  {*}       valueA First value
   * @param  {*}       valueB Second value
   * @return {Boolean}        True if equal else false
   * @private
   */
  _isEqual(valueA, valueB) {
    return !this._compareFunc(valueA, valueB) && !this._compareFunc(valueB, valueA);
  }

  /**
   * Updates node height
   * @param  {Node} node Node to update
   * @return {None}
   * @private
   */
  _updateHeight(node) {
    node.height = Math.max(this._height(node.left), this._height(node.right)) + 1;
  }

  /**
   * Gets balance factor
   * @param  {Node}   node Node to check
   * @return {Number}      Balance factor
   * @private
   */
  _balanceFactor(node) {
    return node === null ? 0 : this._height(node.left) - this._height(node.right);
  }

  /**
   * Rotates subtree to the right
   * @param  {Node} node Subtree root
   * @return {Node}      New subtree root
   * @private
   */
  _rotateRight(node) {
    const newRoot = node.left;
    const subtree = newRoot.right;

    newRoot.right = node;
    node.left = subtree;

    this._updateHeight(node);
    this._updateHeight(newRoot);

    return newRoot;
  }

  /**
   * Rotates subtree to the left
   * @param  {Node} node Subtree root
   * @return {Node}      New subtree root
   * @private
   */
  _rotateLeft(node) {
    const newRoot = node.right;
    const subtree = newRoot.left;

    newRoot.left = node;
    node.right = subtree;

    this._updateHeight(node);
    this._updateHeight(newRoot);

    return newRoot;
  }

  /**
   * Balances a subtree
   * @param  {Node} node Subtree root
   * @return {Node}      Balanced subtree root
   * @private
   */
  _balance(node) {
    if (node === null) {
      return null;
    }

    this._updateHeight(node);

    const balanceFactor = this._balanceFactor(node);

    if (balanceFactor > 1) {
      if (this._balanceFactor(node.left) < 0) {
        node.left = this._rotateLeft(node.left);
      }
      return this._rotateRight(node);
    }

    if (balanceFactor < -1) {
      if (this._balanceFactor(node.right) > 0) {
        node.right = this._rotateRight(node.right);
      }
      return this._rotateLeft(node);
    }

    return node;
  }

  /**
   * Inserts value in the tree
   * @param  {*}      value Value to insert
   * @return {AVLTree}      `this`
   * @public
   */
  insert(value) {
    const inserted = { value: false };

    this._root = this._insert(this._root, value, inserted);

    if (inserted.value) {
      this._size += 1;
    }

    return this;
  }

  /**
   * Inserts value recursively
   * @param  {Node}   node     Subtree root
   * @param  {*}      value    Value to insert
   * @param  {Object} inserted Inserted flag
   * @return {Node}            Subtree root
   * @private
   */
  _insert(node, value, inserted) {
    if (node === null) {
      inserted.value = true;
      return new Node(value);
    }

    if (this._isEqual(value, node.value)) {
      return node;
    }

    if (this._compareFunc(value, node.value)) {
      node.left = this._insert(node.left, value, inserted);
    } else {
      node.right = this._insert(node.right, value, inserted);
    }

    return this._balance(node);
  }

  /**
   * Searches value in the tree
   * @param  {*}    value Value to search
   * @return {Node}       Node if found else null
   * @public
   */
  search(value) {
    let reference = this._root;

    while (reference !== null) {
      if (this._isEqual(value, reference.value)) {
        return reference;
      }

      reference = this._compareFunc(value, reference.value) ? reference.left : reference.right;
    }

    return null;
  }

  /**
   * Checks whether value exists in the tree
   * @param  {*}       value Value to search
   * @return {Boolean}       True if found else false
   * @public
   */
  contains(value) {
    return this.search(value) !== null;
  }

  /**
   * Gets minimum node for a subtree
   * @param  {Node} node Subtree root
   * @return {Node}      Minimum node
   * @private
   */
  _minNode(node) {
    let reference = node;

    while (reference.left !== null) {
      reference = reference.left;
    }

    return reference;
  }

  /**
   * Removes value from the tree
   * @param  {*}      value Value to remove
   * @return {AVLTree}      `this`
   * @public
   */
  remove(value) {
    const removed = { value: false };

    this._root = this._remove(this._root, value, removed);

    if (removed.value) {
      this._size -= 1;
    }

    return this;
  }

  /**
   * Removes value recursively
   * @param  {Node}   node    Subtree root
   * @param  {*}      value   Value to remove
   * @param  {Object} removed Removed flag
   * @return {Node}           Subtree root
   * @private
   */
  _remove(node, value, removed) {
    if (node === null) {
      return null;
    }

    if (this._compareFunc(value, node.value)) {
      node.left = this._remove(node.left, value, removed);
    } else if (this._compareFunc(node.value, value)) {
      node.right = this._remove(node.right, value, removed);
    } else {
      removed.value = true;

      if (node.left === null) {
        return node.right;
      }

      if (node.right === null) {
        return node.left;
      }

      const successor = this._minNode(node.right);
      const innerRemoved = { value: false };

      node.value = successor.value;
      node.right = this._remove(node.right, successor.value, innerRemoved);
    }

    return this._balance(node);
  }

  /**
   * Returns inorder traversal
   * @return {Array} Values in sorted order
   * @public
   */
  inOrder() {
    const result = [];

    this._inOrder(this._root, result);

    return result;
  }

  /**
   * Traverses tree inorder recursively
   * @param  {Node}  node   Current node
   * @param  {Array} result Traversal result
   * @return {None}
   * @private
   */
  _inOrder(node, result) {
    if (node === null) {
      return;
    }

    this._inOrder(node.left, result);
    result.push(node.value);
    this._inOrder(node.right, result);
  }

  /**
   * Returns string representing the tree
   * @return {String} String representation
   * @public
   */
  toString() {
    return this.inOrder().join(', ');
  }
}

module.exports = AVLTree;
