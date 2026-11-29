// 1. Function to check whether a number is prime
function isPrime(n) {
  if (n <= 1) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}
console.log("Is 17 prime?", isPrime(17));
console.log("Is 20 prime?", isPrime(20));

// 2. Recursive function to calculate factorial
function factorial(n) {
  if (n < 0) return "Invalid input";
  if (n === 0 || n === 1) return 1;
  return n * factorial(n - 1);
}
console.log("5! =", factorial(5));

// 3. Arrow function that returns the square of a number
const square = (num) => num * num;
console.log("Square of 9:", square(9));