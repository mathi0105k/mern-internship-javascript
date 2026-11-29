// 1. Find the largest of three numbers
const a = 34, b = 89, c = 56;
if (a >= b && a >= c) {
  console.log("Largest:", a);
} else if (b >= a && b >= c) {
  console.log("Largest:", b);
} else {
  console.log("Largest:", c);
}

// 2. Check whether a year is a leap year
const year = 2028;
const isLeap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
console.log(`${year} is leap year:`, isLeap);

// 3. Simple calculator using switch for + - * /
function calculator(n1, n2, op) {
  switch (op) {
    case "+": return n1 + n2;
    case "-": return n1 - n2;
    case "*": return n1 * n2;
    case "/": return n2 !== 0 ? n1 / n2 : "Cannot divide by zero";
    default: return "Invalid operator";
  }
}
console.log("12 / 4 =", calculator(12, 4, "/"));