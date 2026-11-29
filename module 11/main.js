// Import default and named exports from calcModule.js
import calculatorInfo, { add, subtract, multiply, divide } from "./calcModule.js";

console.log(calculatorInfo());
console.log("Add (15 + 7):", add(15, 7));
console.log("Subtract (15 - 7):", subtract(15, 7));
console.log("Multiply (15 * 7):", multiply(15, 7));
console.log("Divide (15 / 3):", divide(15, 3));