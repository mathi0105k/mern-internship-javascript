// 1. Store name, age, and student status and print each with its type
const myName = "Mathivana M A";
const myAge = 19;
const isStudent = true;
console.log(myName, typeof myName);
console.log(myAge, typeof myAge);
console.log(isStudent, typeof isStudent);

// 2. Swap the values of two variables
let x = 10;
let y = 20;
[x, y] = [y, x];
console.log("Swapped:", x, y);

// 3. Convert the string "99.5" to a number and add 0.5 to it
const result = Number("99.5") + 0.5;
console.log("Result:", result);