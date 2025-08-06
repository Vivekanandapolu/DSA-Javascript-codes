function sortPositiveNegative(nums) {
  let left = 0,
    right = nums.length - 1;

  while (left < right) {
    if (nums[left] < 0) {
      left++;
    } else if (nums[right] >= 0) {
      right--;
    } else {
      [nums[left], nums[right]] = [nums[right], nums[left]];
      left++;
      right--;
    }
  }

  return nums;
}

sortPositiveNegative([-3, -2, 4, -1, 2, 3, -5]);
// ✅ Test Cases
// console.log(sortPositiveNegative([-3, -2, 4, -1, 2, 3, -5])); // ✅ [-3, -2, -5, -1, 2, 3, 4]
// console.log(sortPositiveNegative([5, -1, -2, 6, -7]));        // ✅ [-1, -2, -7, 6, 5]
