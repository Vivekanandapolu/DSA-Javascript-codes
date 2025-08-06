// //Brute Force approach

// // function maxSubarraySum(arr, k) {
// //   if (arr.length < k || !arr.length) return null;
// //   let maxSum = -Infinity;

// //   for (let i = 0; i <= arr.length - k; i++) {
// //     let sum = 0;
// //     for (let j = i; j < i + k; j++) {
// //       sum += arr[j];
// //     }
// //     maxSum = Math.max(maxSum, sum);
// //   }

// //   return maxSum;
// // }

// // console.log(maxSubarraySum([2, 3, 4, 1, 5, 6, 2, 8], 3)); // Output: 16

// //Optimized solution

// // function maxSubarraySum(arr, k) {
// //   if (arr.length < k) return null;
// //   let tempSum = 0;
// //   let maxSum = -Infinity;
// //   for (let i = 0; i < k; i++) {
// //     tempSum += arr[i];
// //   }
// //   maxSum = tempSum;
// //   for (let j = k; j < arr.length; j++) {
// //     tempSum = tempSum - arr[j - k] + arr[j];
// //     maxSum = Math.max(maxSum, tempSum);
// //   }

// //   return tempSum;
// // }

// // console.log(maxSubarraySum([2, 3, 4, 1, 5, 6, 2, 8], 5)); // Output: 16  o(n) time & o(1) space complexity

// function maxSubarraySum(arr, num) {
//   // add whatever parameters you deem necessary - good luck!
//   if (num > arr.length) return null;
//   let maxSum = 0;
//   let tempSum = 0;

//   for (let i = 0; i < num; i++) {
//     tempSum += arr[i];
//   }

//   maxSum = tempSum;

//   for (let i = num; i < arr.length; i++) {
//     tempSum = tempSum - arr[i - num] + arr[i];
//     maxSum = Math.max(maxSum, tempSum);
//   }
//   return maxSum;
// }
// console.log(maxSubarraySum([100, 200, 300, 400], 0));

function maxSubarraySum(arr, num) {
  // add whatever parameters you deem necessary - good luck!

  if (num > arr.length) return null;
  let maxSum = -Infinity;

  for (let i = 0; i < arr.length - num + 1; i++) {
    let temp = 0;
    for (let j = 0; j < num; j++) {
      temp += arr[j];
      if (temp > maxSum) {
        maxSum = temp;
      }
      console.log(temp, maxSum);
    }
  }

  return maxSum;
}

console.log(
  maxSubarraySum([2002, 234, 23, 32432, 432, 432432, 432, 100, 300, 400], 3)
);
