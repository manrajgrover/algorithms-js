/**
 * Sieve of Eratosthenes
 * @param  {Number} limit Upper bound
 * @return {Array}        Prime numbers less than or equal to limit
 */
const sieveOfEratosthenes = (limit = 0) => {
  limit = Math.floor(limit);

  if (limit < 2) {
    return [];
  }

  const sieve = new Array(limit + 1);
  const primes = [];

  sieve.fill(true);
  sieve[0] = false;
  sieve[1] = false;

  for (let number = 2; number * number <= limit; number += 1) {
    if (!sieve[number]) {
      continue;
    }

    for (let multiple = number * number; multiple <= limit; multiple += number) {
      sieve[multiple] = false;
    }
  }

  for (let number = 2; number <= limit; number += 1) {
    if (sieve[number]) {
      primes.push(number);
    }
  }

  return primes;
};

module.exports = sieveOfEratosthenes;
