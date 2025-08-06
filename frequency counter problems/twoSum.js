// //Effiecnt method
// function twoSum(nums, target) {
//   if (!nums.length) return [];
//   let counter = {};
//   for (let i = 0; i < nums.length; i++) {
//     let differ = target - nums[i];
//     if (counter.hasOwnProperty(differ)) {
//       return [counter[differ], i];
//     }
//     counter[nums[i]] = i;
//   }
//   return [];
// }

// console.log(twoSum([2, 7, 11, 15], 9));

var twoSum = function (nums, target) {
  const counter = {};

  for (let i = 0; i < nums.length; i++) {
    let complement = target - nums[i];
    if (counter.hasOwnProperty(complement)) {
      return [counter[complement], i];
    }
    counter[nums[i]] = i;
  }
  return [];
};
