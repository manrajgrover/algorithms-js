/**
 * Class for Union Find / Disjoint Set
 */
class UnionFind {
  constructor(data = []) {
    /** @private */
    this._parents = {};
    /** @private */
    this._ranks = {};
    /** @private */
    this._size = 0;

    data.forEach(value => this.add(value));
  }

  /**
   * Get number of elements tracked by Union Find
   * @return {Number} Number of elements
   * @public
   */
  get size() {
    return this._size;
  }

  /**
   * Check whether element exists
   * @param  {*}       value Element to check
   * @return {Boolean}       True if present else false
   * @private
   */
  _has(value) {
    return Object.prototype.hasOwnProperty.call(this._parents, String(value));
  }

  /**
   * Adds an element as a new set
   * @param  {*}         value Element to add
   * @return {UnionFind}       `this`
   * @public
   */
  add(value) {
    const key = String(value);

    if (!this._has(key)) {
      this._parents[key] = key;
      this._ranks[key] = 0;
      this._size += 1;
    }

    return this;
  }

  /**
   * Finds representative element for the set
   * @param  {*}      value Element to find
   * @return {String}       Set representative
   * @public
   */
  find(value) {
    const key = String(value);

    if (!this._has(key)) {
      throw new Error(`Element ${key} does not exist`);
    }

    if (this._parents[key] !== key) {
      this._parents[key] = this.find(this._parents[key]);
    }

    return this._parents[key];
  }

  /**
   * Unions two sets
   * @param  {*}         valueA First element
   * @param  {*}         valueB Second element
   * @return {UnionFind}        `this`
   * @public
   */
  union(valueA, valueB) {
    this.add(valueA);
    this.add(valueB);

    const rootA = this.find(valueA);
    const rootB = this.find(valueB);

    if (rootA === rootB) {
      return this;
    }

    if (this._ranks[rootA] < this._ranks[rootB]) {
      this._parents[rootA] = rootB;
    } else if (this._ranks[rootA] > this._ranks[rootB]) {
      this._parents[rootB] = rootA;
    } else {
      this._parents[rootB] = rootA;
      this._ranks[rootA] += 1;
    }

    return this;
  }

  /**
   * Checks whether two elements are in the same set
   * @param  {*}       valueA First element
   * @param  {*}       valueB Second element
   * @return {Boolean}        True if connected else false
   * @public
   */
  connected(valueA, valueB) {
    return this.find(valueA) === this.find(valueB);
  }
}

module.exports = UnionFind;
