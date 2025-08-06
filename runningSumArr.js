//Optimized

function runningSum(nums) {
  let sumArr = [];
  sumArr[0] = nums[0];
  for (let i = 1; i < nums.length; i++) {
    sumArr[i] = sumArr[i - 1] + nums[i];
  }
  return sumArr;
}

runningSum([1, 2, 3, 4]);

//burte force approach

// function runningSum(nums) {
//     let sumArr = [];
//     for (let i = 0; i < nums.length; i++) {
//       let sum = 0;
//       for (let j = 0; j <= i; j++) {
//         sum += nums[j];
//       }
//       sumArr.push(sum);
//     }
//     console.log(sumArr);
//     return sumArr;
//   }

//   runningSum([1, 2, 3, 4]);
