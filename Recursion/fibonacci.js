// function fibonacciRecursive(n) {
//   if (n <= 0) return 0; // Base case
//   if (n === 1) return 1; // Base case
//   return fibonacciRecursive(n - 1) + fibonacciRecursive(n - 2); // Recursive relation
// }

// console.log(fibonacciRecursive(35));

// function fibonacciMemo(n, memo = {}) {
//   if (n <= 0) return 0; // Base case
//   if (n === 1) return 1; // Base case
//   if (memo[n]) return memo[n]; // ✅ Use cached result if available

//   memo[n] = fibonacciMemo(n - 1, memo) + fibonacciMemo(n - 2, memo); // ✅ Store computed result
//   return memo[n];
// }

// // ✅ Test Cases
// fibonacciMemo(50);

function fibonacciIterative(n) {
  if (n <= 0) return 0;
  if (n === 1) return 1;

  let prev = 0,
    curr = 1;
  for (let i = 2; i <= n; i++) {
    let next = prev + curr;
    prev = curr;
    curr = next;
  }

  return curr;
}

// ✅ Test Cases
console.log(fibonacciIterative(50)); // ✅ Output: 5
