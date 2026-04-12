/**
 * Calculates the factorial of a number
 * @param {number} n - The number to calculate factorial for
 * @returns {number} The factorial of n
 */

const factorial = (n) => {
    if (!Number.isInteger(n)) throw new TypeError("Input must be an integer");
    if (n < 0)
        throw new RangeError("Factorial is not valid for negative numbers");
    if (n === 0 || n === 1) return 1;
    return n * factorial(n - 1);
}

module.exports = factorial;