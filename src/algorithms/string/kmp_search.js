/**
 * Builds longest prefix suffix table for KMP search
 * @param  {String} pattern Pattern to preprocess
 * @return {Array}          Longest prefix suffix table
 */
const buildTable = (pattern) => {
  const table = new Array(pattern.length);
  let length = 0;
  let i = 1;

  table[0] = 0;

  while (i < pattern.length) {
    if (pattern[i] === pattern[length]) {
      length += 1;
      table[i] = length;
      i += 1;
    } else if (length !== 0) {
      length = table[length - 1];
    } else {
      table[i] = 0;
      i += 1;
    }
  }

  return table;
};

/**
 * Knuth-Morris-Pratt string search algorithm
 * @param  {String} text    Text to search
 * @param  {String} pattern Pattern to find
 * @return {Number}         First index of pattern, if found
 */
const kmpsearch = (text = '', pattern = '') => {
  if (pattern.length === 0) {
    return 0;
  }

  if (text.length === 0) {
    return -1;
  }

  const table = buildTable(pattern);
  let i = 0;
  let j = 0;

  while (i < text.length) {
    if (text[i] === pattern[j]) {
      i += 1;
      j += 1;

      if (j === pattern.length) {
        return i - j;
      }
    } else if (j !== 0) {
      j = table[j - 1];
    } else {
      i += 1;
    }
  }

  return -1;
};

module.exports = kmpsearch;
