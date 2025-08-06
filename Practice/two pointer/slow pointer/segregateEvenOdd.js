function segregateEvenOdd(nums) {
  let left = 0; //to track the even numbers
  let right = nums.length - 1; //to track the odd numbers

  while (left < right) {
    if (nums[left] % 2 === 0) {
      left++;
    } else if (nums[right] % 2 !== 0) {
      right--;
    } else {
      [nums[left], nums[right]] = [nums[right], nums[left]];
      right--;
      left++;
    }
  }
  return nums;
}
console.log(segregateEvenOdd([1, 2, 3, 4, 5, 6])); // ✅ [6, 2, 4, 3, 5, 1]
console.log(segregateEvenOdd([1, 3, 5, 7, 8])); // ✅ [8, 3, 5, 7, 1]
