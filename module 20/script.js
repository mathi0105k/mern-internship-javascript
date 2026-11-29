// 1. Reverse a String and Check Palindrome
const reverse = s => [...s].reverse().join("");
const isPalindrome = s => {
  const t = s.toLowerCase().replace(/[^a-z0-9]/g, "");
  return t === reverse(t);
};
console.log(reverse("intern"));
console.log(isPalindrome("Madam"), isPalindrome("React"));

// 2. Prime Numbers up to N
function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) return false;
  }
  return true;
}
const primes = [];
for (let n = 1; n <= 30; n++) if (isPrime(n)) primes.push(n);
console.log(primes.join(", "));

// 3. FizzBuzz
const result = [];
for (let i = 1; i <= 15; i++) {
  let out = "";
  if (i % 3 === 0) out += "Fizz";
  if (i % 5 === 0) out += "Buzz";
  result.push(out || i);
}
console.log(result.join(" "));

// 4. Character Frequency
const frequency = word =>
  [...word].reduce((map, ch) => {
    map[ch] = (map[ch] ?? 0) + 1;
    return map;
  }, {});
console.log(frequency("banana"));

// 5. Second Largest Number
function secondLargest(arr) {
  const sorted = [...new Set(arr)].sort((a, b) => b - a);
  return sorted[1] ?? null;
}
console.log(secondLargest([10, 40, 40, 25]));
console.log(secondLargest([5, 5]));

// 6. Flatten a Nested Array
const nested = [1, [2, [3, [4]]], 5];
console.log(nested.flat(Infinity));

// 7. Debounce Function
function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}
const search = debounce(q => console.log("Searching:", q), 100);
search("r");
search("re");
search("react");