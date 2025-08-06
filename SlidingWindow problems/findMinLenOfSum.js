function minLenSubArrSum(arr, targetSum) {
  let minLen = Infinity,
    maxSum = 0,
    left = 0;

  for (let right = 0; right < arr.length; right++) {
    maxSum += arr[right];
    while (maxSum >= targetSum) {
      minLen = Math.min(minLen, right - left + 1);
      maxSum -= arr[left];
      left++;
    }
  }
  return minLen === Infinity ? 0 : minLen;
}
console.log(minLenSubArrSum([2, 5, 3, 4, 1], 3));
