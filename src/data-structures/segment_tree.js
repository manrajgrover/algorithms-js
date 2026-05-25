/**
 * Class for Segment Tree
 */
class SegmentTree {
  constructor(data = [], combineFunc = (a, b) => a + b, defaultValue = 0) {
    /** @private */
    this._list = data.slice();
    /** @private */
    this._combineFunc = combineFunc;
    /** @private */
    this._defaultValue = defaultValue;
    /** @private */
    this._tree = new Array(this._list.length * 4);

    if (this._list.length > 0) {
      this._build(1, 0, this._list.length - 1);
    }
  }

  /**
   * Get size of Segment Tree
   * @return {Number} Size of source array
   * @public
   */
  get size() {
    return this._list.length;
  }

  /**
   * Check if tree is empty
   * @return {Boolean} True if empty else false
   * @public
   */
  isEmpty() {
    return this.size === 0;
  }

  /**
   * Builds the tree recursively
   * @param  {Number} node  Tree node index
   * @param  {Number} left  Left bound
   * @param  {Number} right Right bound
   * @return {None}
   * @private
   */
  _build(node, left, right) {
    if (left === right) {
      this._tree[node] = this._list[left];
      return;
    }

    const mid = left + ((right - left) >> 1);

    this._build(2 * node, left, mid);
    this._build((2 * node) + 1, mid + 1, right);
    this._tree[node] = this._combineFunc(this._tree[2 * node], this._tree[(2 * node) + 1]);
  }

  /**
   * Validates an index against the source array
   * @param  {Number} index Index to validate
   * @return {None}
   * @private
   */
  _validateIndex(index) {
    if (index < 0 || index >= this.size) {
      throw new RangeError('Index out of range');
    }
  }

  /**
   * Updates a value in the source array and tree
   * @param  {Number}      index Index to update
   * @param  {*}           value New value
   * @return {SegmentTree}       `this`
   * @public
   */
  update(index, value) {
    this._validateIndex(index);
    this._update(1, 0, this.size - 1, index, value);

    return this;
  }

  /**
   * Updates a value recursively
   * @param  {Number} node  Tree node index
   * @param  {Number} left  Left bound
   * @param  {Number} right Right bound
   * @param  {Number} index Source index
   * @param  {*}      value New value
   * @return {None}
   * @private
   */
  _update(node, left, right, index, value) {
    if (left === right) {
      this._list[index] = value;
      this._tree[node] = value;
      return;
    }

    const mid = left + ((right - left) >> 1);

    if (index <= mid) {
      this._update(2 * node, left, mid, index, value);
    } else {
      this._update((2 * node) + 1, mid + 1, right, index, value);
    }

    this._tree[node] = this._combineFunc(this._tree[2 * node], this._tree[(2 * node) + 1]);
  }

  /**
   * Gets combined value in given range
   * @param  {Number} left  Left index
   * @param  {Number} right Right index
   * @return {*}            Combined range value
   * @public
   */
  rangeQuery(left, right) {
    if (this.isEmpty()) {
      throw new RangeError('Cannot query an empty tree');
    }

    if (left > right) {
      [left, right] = [right, left];
    }

    this._validateIndex(left);
    this._validateIndex(right);

    return this._rangeQuery(1, 0, this.size - 1, left, right);
  }

  /**
   * Gets combined value recursively
   * @param  {Number} node       Tree node index
   * @param  {Number} left       Current left bound
   * @param  {Number} right      Current right bound
   * @param  {Number} queryLeft  Query left bound
   * @param  {Number} queryRight Query right bound
   * @return {*}                 Combined range value
   * @private
   */
  _rangeQuery(node, left, right, queryLeft, queryRight) {
    if (queryLeft <= left && right <= queryRight) {
      return this._tree[node];
    }

    if (right < queryLeft || left > queryRight) {
      return this._defaultValue;
    }

    const mid = left + ((right - left) >> 1);
    const leftResult = this._rangeQuery(2 * node, left, mid, queryLeft, queryRight);
    const rightResult = this._rangeQuery((2 * node) + 1, mid + 1, right, queryLeft, queryRight);

    return this._combineFunc(leftResult, rightResult);
  }
}

module.exports = SegmentTree;
