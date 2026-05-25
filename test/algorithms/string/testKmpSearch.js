/* eslint-env mocha */
const kmpsearch = require('../../../src').algorithms.string.kmpsearch;
const assert = require('assert');

describe('KMP Search', () => {
  it('should find pattern in string', () => {
    assert.equal(kmpsearch('abxabcabcaby', 'abcaby'), 6);
  });

  it('should return -1 when pattern is missing', () => {
    assert.equal(kmpsearch('abcdef', 'gh'), -1);
  });

  it('should return 0 for empty pattern', () => {
    assert.equal(kmpsearch('abcdef', ''), 0);
  });

  it('should find overlapping pattern start', () => {
    assert.equal(kmpsearch('aaaaa', 'aaa'), 0);
  });
});
