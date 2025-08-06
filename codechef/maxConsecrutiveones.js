function findMaxConsecutiveOnes(nums) {
  if (!nums.length) return 0;
  let maxLength = 0,
    tempLen = 0;
  for (let i of nums) {
    if (i === 1) {
      tempLen += 1;
      maxLength = Math.max(maxLength, tempLen);
    } else {
      tempLen = 0;
    }
  }
  return maxLength;
}
findMaxConsecutiveOnes([1, 1, 0, 1, 1, 1]);
