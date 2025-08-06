// This logic efficiently sorts an array consisting of 0s, 1s, and 2s using the Dutch National Flag Algorithm
//  — an optimal approach with O(n) time complexity.

function sortColors(nums) {
  let low = 0,
    mid = 0,
    high = nums.length - 1;
  while (mid <= high) {
    if (nums[mid] === 0) {
      // [low,mid] = [mid,low] => mid=high,high = mid;( without seperate lines we cannot do that )
      [nums[low], nums[mid]] = [nums[mid], nums[low]];
      mid++;
      low++;
    } else if (nums[mid] === 1) {
      mid++;
    } else {
      // [mid,high] = [high,mid] => mid=high,high = mid;( without seperate lines we cannot do that )
      [nums[mid], nums[high]] = [nums[high], nums[mid]];
      high--;
    }
  }
  console.log(nums);
  return nums;
}

sortColors([2, 2, 2, 0, 0, 1]);

// // ✅ Test Cases
// console.log(sortColors([2, 0, 2, 1, 1, 0])); // ✅ [0, 0, 1, 1, 2, 2]
// console.log(sortColors([2, 2, 2, 0, 0, 1])); // ✅ [0, 0, 1, 2, 2, 2]
