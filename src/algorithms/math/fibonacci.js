/**
 * Generates the first n Fibonacci numbers.
 * @param {number} n 
 * @returns {number[]}
 */
const fibonacci = (n) => {
  const sequence = [0, 1];
  if (n <= 2) return sequence.slice(0, n);

  for (let i = 2; i < n; i++) {
    sequence.push(sequence[i - 1] + sequence[i - 2]);
  }
  return sequence;
};

export default fibonacci;