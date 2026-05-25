class Node {
  constructor(value) {
    this._value = value;
    this._left = null;
    this._right = null;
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
}

/**
 * Class for Binary Search Tree
 */
class BinarySearchTree {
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
   * Check if tree is empty
   * @return {Boolean} True if empty else false
   * @public
   */
  isEmpty() {
    return this._size === 0;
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
   * Inserts value in the tree
   * @param  {*}                value Value to insert
   * @return {BinarySearchTree}       `this`
   * @public
   */
  insert(value) {
    if (this._root === null) {
      this._root = new Node(value);
      this._size += 1;
      return this;
    }

    let reference = this._root;

    while (reference !== null) {
      if (this._isEqual(value, reference.value)) {
        return this;
      }

      if (this._compareFunc(value, reference.value)) {
        if (reference.left === null) {
          reference.left = new Node(value);
          this._size += 1;
          return this;
        }
        reference = reference.left;
      } else {
        if (reference.right === null) {
          reference.right = new Node(value);
          this._size += 1;
          return this;
        }
        reference = reference.right;
      }
    }

    return this;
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
   * Gets minimum value
   * @return {*} Minimum value or null
   * @public
   */
  min() {
    const node = this._minNode(this._root);
    return node === null ? null : node.value;
  }

  /**
   * Gets maximum value
   * @return {*} Maximum value or null
   * @public
   */
  max() {
    let reference = this._root;

    if (reference === null) {
      return null;
    }

    while (reference.right !== null) {
      reference = reference.right;
    }

    return reference.value;
  }

  /**
   * Gets minimum node for a subtree
   * @param  {Node} node Subtree root
   * @return {Node}      Minimum node
   * @private
   */
  _minNode(node) {
    let reference = node;

    if (reference === null) {
      return null;
    }

    while (reference.left !== null) {
      reference = reference.left;
    }

    return reference;
  }

  /**
   * Removes value from the tree
   * @param  {*}                value Value to remove
   * @return {BinarySearchTree}       `this`
   * @public
   */
  remove(value) {
    const result = this._remove(this._root, value);

    this._root = result.node;

    if (result.removed) {
      this._size -= 1;
    }

    return this;
  }

  /**
   * Removes value recursively
   * @param  {Node}   node  Subtree root
   * @param  {*}      value Value to remove
   * @return {Object}       Result with subtree root and removed flag
   * @private
   */
  _remove(node, value) {
    if (node === null) {
      return { node: null, removed: false };
    }

    if (this._compareFunc(value, node.value)) {
      const result = this._remove(node.left, value);
      node.left = result.node;
      return { node, removed: result.removed };
    }

    if (this._compareFunc(node.value, value)) {
      const result = this._remove(node.right, value);
      node.right = result.node;
      return { node, removed: result.removed };
    }

    if (node.left === null) {
      return { node: node.right, removed: true };
    }

    if (node.right === null) {
      return { node: node.left, removed: true };
    }

    const successor = this._minNode(node.right);
    const result = this._remove(node.right, successor.value);

    node.value = successor.value;
    node.right = result.node;

    return { node, removed: true };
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
   * Returns preorder traversal
   * @return {Array} Values in preorder
   * @public
   */
  preOrder() {
    const result = [];

    this._preOrder(this._root, result);

    return result;
  }

  /**
   * Traverses tree preorder recursively
   * @param  {Node}  node   Current node
   * @param  {Array} result Traversal result
   * @return {None}
   * @private
   */
  _preOrder(node, result) {
    if (node === null) {
      return;
    }

    result.push(node.value);
    this._preOrder(node.left, result);
    this._preOrder(node.right, result);
  }

  /**
   * Returns postorder traversal
   * @return {Array} Values in postorder
   * @public
   */
  postOrder() {
    const result = [];

    this._postOrder(this._root, result);

    return result;
  }

  /**
   * Traverses tree postorder recursively
   * @param  {Node}  node   Current node
   * @param  {Array} result Traversal result
   * @return {None}
   * @private
   */
  _postOrder(node, result) {
    if (node === null) {
      return;
    }

    this._postOrder(node.left, result);
    this._postOrder(node.right, result);
    result.push(node.value);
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

module.exports = BinarySearchTree;
