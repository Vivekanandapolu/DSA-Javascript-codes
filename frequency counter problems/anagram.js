//check the second string is the anagram of the first string ,(check the both string are same or not when re-arrange the letters in the word )

//Approch 1
// function checkAnagram(str1, str2) {
//   //Check the Length of the both stings are equal
//   if (str1.length !== str2.length ) {
//     return false;
//   }
//   let counter1 = {};
//   let counter2 = {};

//   // store the occurences of each character in the respective object counter1
//   for (let i of str1) {
//     counter1[i] = (counter1[i] || 0) + 1;
//   }
//   // store the occurences of each character in the respective object counter2

//   for (let i of str2) {
//     counter2[i] = (counter2[i] || 0) + 1;
//   }
//   for (let key in counter1) {
//     //v=2-> check v value == counter2['v'] that matches the value
//     if (counter2[key] !== counter1[key]) {
//       return false;
//     }
//   }
//   return true;
// }

// let str1 = "text";
// let str2 = "extt";
// console.log(checkAnagram(str1, str2));

//Approch2
function checkAnagram2(str1, str2) {
  //Check the Length of the both stings are equal
  if (str1.length !== str2.length) {
    return false;
  }
  let counter = {};

  // store the occurences of each character in the respective object counter
  for (let i of str1) {
    counter[i] = (counter[i] || 0) + 1;
  }

  for (let i of str2) {
    if (!counter[i]) return false;
    counter[i]--;
  }

  return true;
}

let str1 = "text";
let str2 = "extt";
console.log(checkAnagram2(str1, str2));
