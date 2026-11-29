// 1. Closure-based createCounter() with increment, decrement, and reset
function createCounter(initialValue = 0) {
  let count = initialValue;
  return {
    increment() {
      count++;
      return count;
    },
    decrement() {
      count--;
      return count;
    },
    reset() {
      count = initialValue;
      return count;
    }
  };
}

const counter = createCounter(10);
console.log("Increment:", counter.increment()); // 11
console.log("Increment:", counter.increment()); // 12
console.log("Decrement:", counter.decrement()); // 11
console.log("Reset:", counter.reset());         // 10

// 2. Memoized Fibonacci function using a cache object
function memoizedFibonacci() {
  const cache = {};
  return function fib(n) {
    if (n in cache) return cache[n];
    if (n <= 1) return n;
    cache[n] = fib(n - 1) + fib(n - 2);
    return cache[n];
  };
}

const fastFib = memoizedFibonacci();
console.log("Fibonacci(10):", fastFib(10));
console.log("Fibonacci(40):", fastFib(40));

// 3. Demonstrate var vs let inside a setTimeout loop
console.log("--- var vs let in setTimeout loop ---");
for (var i = 1; i <= 3; i++) {
  setTimeout(() => console.log("var loop i:", i), 100); // Prints 4, 4, 4
}

for (let j = 1; j <= 3; j++) {
  setTimeout(() => console.log("let loop j:", j), 200); // Prints 1, 2, 3
}