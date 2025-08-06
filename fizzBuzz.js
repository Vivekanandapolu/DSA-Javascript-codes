// function fizzBuzz(n) {
//   let answer = [];
//   for (let i = 1; i <= n; i++) {
//     if (i % 3 === 0 && i % 5 === 0) {
//       answer.push("FizzBuzz");
//     } else if (i % 5 === 0) {
//       answer.push("Fizz");
//     } else if (i % 3 === 0) {
//       answer.push("Buzz");
//     } else {
//       answer.push(i.toString());
//     }
//   }
//   console.log(answer);
//   return answer;
// }

// fizzBuzz(3);

//Using recursion function inefficient for memory (heap out of memory)

function fizzBuzz(n, newArr = []) {
  if (n === 0) return newArr;

  let value =
    n % 3 === 0 && n % 5 === 0
      ? "FizzBuzz"
      : n % 3 === 0
      ? "Fizz"
      : n % 5 === 0
      ? "Buzz"
      : n.toString();

  return fizzBuzz(n - 1, [value, ...newArr]);
}

console.log(fizzBuzz(3));
