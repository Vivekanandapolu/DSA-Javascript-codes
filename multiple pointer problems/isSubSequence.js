// finding the same nuumber of character count without stcrict sequence
// function isSubsequence(str1, str2) {
//   // good luck. Add any arguments you deem necessary.
//   if (!str1 || !str2) return false;
//   let counter = {};
//   for (let i of str2) {
//     counter[i] = (counter[i] || 0) + 1;
//   }

//   for (let val of str1) {
//     if (!counter[val]) return false;
//     counter[val]--;
//   }
//   return true;
// }

// console.log(isSubsequence("sing", "sting"));

//With Strict sequence find the exact sub string in the string 2 with str1;

function isSubsequence(str1, str2) {
  let i = 0;
  let j = 0;
  if (!str1) return true;
  while (j < str2.length) {
    if (str2[j] === str1[i]) i++;
    if (i === str1.length) return true;
    j++;
  }
  return false;
}

isSubsequence("abc", "fabc");
