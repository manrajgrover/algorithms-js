/**
 * Computes Euler's Totient Function phi(n),
 * which counts the positive integers up to n that are relatively prime to n.
 *
 * @param {number} n - Positive integer
 * @returns {number} Count of coprimes up to n
 */
const eulerTotient = (n) => {
  if (n <= 0 || !Number.isInteger(n)) {
    throw new TypeError('Input must be a positive integer');
  }

  let result = n;
  let p = 2;

  while (p * p <= n) {
    if (n % p === 0) {
      while (n % p === 0) {
        n = Math.floor(n / p);
      }
      result -= Math.floor(result / p);
    }
    p += 1;
  }

  if (n > 1) {
    result -= Math.floor(result / n);
  }

  return result;
};

module.exports = eulerTotient;