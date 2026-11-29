// 1. Reverse a string and check whether it is a palindrome (ignoring case and spaces)
function isPalindrome(str) {
  const cleaned = str.toLowerCase().replace(/\s+/g, "");
  const reversed = cleaned.split("").reverse().join("");
  return cleaned === reversed;
}
console.log("'Madam' is palindrome:", isPalindrome("Madam"));
console.log("'nurses run' is palindrome:", isPalindrome("nurses run"));
console.log("'JavaScript' is palindrome:", isPalindrome("JavaScript"));

// 2. Generate a random integer between 1 and 100 inclusive
const randomInt = Math.floor(Math.random() * 100) + 1;
console.log("Random integer (1-100):", randomInt);

// 3. Calculate exact age in years from Date of Birth (2007-11-04)
function calculateAge(dobString) {
  const dob = new Date(dobString);
  const today = new Date();
  let age = today.getFullYear() - dob.getFullYear();
  const monthDiff = today.getMonth() - dob.getMonth();

  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
    age--;
  }
  return age;
}
console.log("DOB: 2007-11-04 | Exact Age in Years:", calculateAge("2007-11-04"));