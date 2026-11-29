// Named exports for arithmetic operations
export const add = (a, b) => a + b;
export const subtract = (a, b) => a - b;
export const multiply = (a, b) => a * b;
export const divide = (a, b) => (b !== 0 ? a / b : "Cannot divide by zero");

// Default export summarizing calculator info
export default function calculatorInfo() {
  return "ES6 Calculator Module — Mathivana M A";
}