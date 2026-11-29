// 1. Find the maximum and minimum values in an array without Math.max / Math.min
const numbers = [45, 12, 89, 3, 67, 24, 91, 18];
let maxVal = numbers[0];
let minVal = numbers[0];

for (let i = 1; i < numbers.length; i++) {
  if (numbers[i] > maxVal) maxVal = numbers[i];
  if (numbers[i] < minVal) minVal = numbers[i];
}
console.log("Array:", numbers);
console.log("Maximum:", maxVal);
console.log("Minimum:", minVal);

// 2. Filter even numbers, square each, and find their total sum using .filter().map().reduce()
const evenSquaresSum = numbers
  .filter((n) => n % 2 === 0)
  .map((n) => n * n)
  .reduce((acc, val) => acc + val, 0);
console.log("Sum of squared even numbers:", evenSquaresSum);

// 3. Remove duplicate values from an array using Set
const withDuplicates = [10, 20, 20, 30, 40, 10, 50, 30];
const uniqueValues = [...new Set(withDuplicates)];
console.log("Unique values:", uniqueValues);