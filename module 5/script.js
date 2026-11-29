// 1. Print the multiplication table of 7
for (let i = 1; i <= 10; i++) {
  console.log(`7 x ${i} = ${7 * i}`);
}

// 2. Find the sum of numbers from 1 to 100
let sum = 0;
for (let i = 1; i <= 100; i++) {
  sum += i;
}
console.log("Sum 1 to 100:", sum);

// 3. Print a centred pyramid pattern of 5 rows
const rows = 5;
for (let i = 1; i <= rows; i++) {
  console.log(" ".repeat(rows - i) + "*".repeat(2 * i - 1));
}