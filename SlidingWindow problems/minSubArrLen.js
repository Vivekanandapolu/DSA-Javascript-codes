//Brute force Algo

// function minSubArrayLen(arr, num) {
//   if (!arr.length) return 0;
//   let minLen = Infinity;

//   for (let i = 0; i < arr.length; i++) {
//     let tempSum = arr[i];
//     if (tempSum >= num) return 1;
//     for (let j = i + 1; j < arr.length; j++) {
//       tempSum += arr[j];
//       if (tempSum >= num) {
//         minLen = Math.min(minLen, j - i + 1);
//         break;
//       }
//     }
//   }
//   return minLen == Infinity ? 0 : minLen;
// }

// minSubArrayLen([1, 4, 16, 22, 5, 7, 8, 9, 10], 39); // 3

function minSubArrayLen(arr, target) {
  if (!arr.length) return 0;
  let left = 0;
  let sum = 0;
  let minLength = Infinity;
  for (let right = 0; right < arr.length; right++) {
    sum += arr[right];
    while (sum >= target) {
      minLength = Math.min(minLength, right - left + 1);
      sum = sum - arr[left];
      left++;
    }
  }
  return minLength == Infinity ? 0 : minLength;
}

minSubArrayLen([1, 4, 16, 22, 5, 7, 8, 9, 10], 50); // 3
