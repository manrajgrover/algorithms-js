/**
 * Class for Bogo Sorting an array
 */
class BogoSort {
  constructor(data = [], compareFunc = (a, b) => a < b,
    maxAttempts = 100000, randomFunc = Math.random) {
    /** @private */
    this._unsortedList = data;
    /** @private */
    this._compareFunc = compareFunc;
    /** @private */
    this._maxAttempts = maxAttempts;
    /** @private */
    this._randomFunc = randomFunc;
    /** @private */
    this._attempts = 0;
    /** @private */
    this._sortedList = this._sort(data.slice());
    /** @private */
    this._length = data.length;
  }

  /**
   * Get size of array
   * @return {Number} Size of array
   * @public
   */
  get size() {
    return this._length;
  }

  /**
   * Get number of shuffle attempts
   * @return {Number} Shuffle attempts
   * @public
   */
  get attempts() {
    return this._attempts;
  }

  /**
   * Get unsorted array
   * @return {Array} Unsorted/Initial array
   * @public
   */
  get unsortedList() {
    return this._unsortedList;
  }

  /**
   * Get sorted array
   * @return {Array} Sorted array
   * @public
   */
  get sortedList() {
    return this._sortedList;
  }

  /**
   * Checks if list is sorted
   * @param  {Array}   list List to check
   * @return {Boolean}      True if sorted else false
   * @private
   */
  _isSorted(list) {
    for (let i = 1; i < list.length; i += 1) {
      if (this._compareFunc(list[i], list[i - 1])) {
        return false;
      }
    }

    return true;
  }

  /**
   * Shuffles list in-place
   * @param  {Array} list List to shuffle
   * @return {Array}      Shuffled list
   * @private
   */
  _shuffle(list) {
    for (let i = list.length - 1; i > 0; i -= 1) {
      const randomIndex = Math.floor(this._randomFunc() * (i + 1));
      const j = Math.min(i, randomIndex);

      [list[i], list[j]] = [list[j], list[i]];
    }

    return list;
  }

  /**
   * Bogo Sorts the array
   * @param  {Array} list Array to be sorted
   * @return {Array}      Sorted array
   * @private
   */
  _sort(list) {
    while (!this._isSorted(list)) {
      if (this._attempts >= this._maxAttempts) {
        throw new Error('BogoSort exceeded maximum attempts');
      }

      this._shuffle(list);
      this._attempts += 1;
    }

    return list;
  }

  /**
   * Get string form of array
   * @return {String} Comma separated string array
   * @public
   */
  toString() {
    return this._sortedList.join(', ');
  }
}

module.exports = BogoSort;
