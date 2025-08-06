//brute force approch O(n2)

// function findLongestSubstring(str) {
//   if (str.length === 0) return 0;

//   let left = 0;
//   let tempStr = "";
//   let maxlength = 0;

//   for (let right = 0; right < str.length; right++) {
//     while (tempStr.includes(str[right])) {
//       tempStr = tempStr.slice(1);
//       left++;
//     }
//     tempStr += str[right];
//     maxlength = Math.max(maxlength, tempStr.length);
//   }

//   return maxlength;
// }

// findLongestSubstring("rithmschool");

//Optimized O(n)

function findLongestSubstring(str) {
  if (str.length === 0) return 0;
  let left = 0;
  let maxLength = 0;
  let uniqueString = new Set();

  for (let i = 0; i < str.length; i++) {
    while (uniqueString.has(str[i])) {
      uniqueString.delete(str[left]);
      left++;
    }
    uniqueString.add(str[i]);
    maxLength = Math.max(maxLength, i - left + 1);
  }
  // console.log(maxLength, uniqueStsring);
  return maxLength;
}
findLongestSubstring("abba");
