// incomplete
function checkPalindrome(str) {
  if (str.length === 0) return false;
  let frequencyCounter = {};
  let oddCount = 0;

  for (let i of str) {
    if (i !== " ") {
      frequencyCounter[i] = (frequencyCounter[i] || 0) + 1;
    }
  }

  for (let num in frequencyCounter) {
    if (frequencyCounter[num] % 2 != 0) {
      oddCount++;
    }
  }
  return oddCount <= 1;
}
// console.log(checkPalindrome("racecar"));

//Method -2

// function checkForPalindrome(str) {
//   if (str.length === 0) return false;
//   return (
//     str.replace(/ /g, " ").split("").reverse().join("").toLowerCase() ===
//     str.replace(/ /g, " ").toLowerCase()
//   );
// }

// console.log(checkForPalindrome("RaceCar"));

//Method -3 Two pointer Approch
function checkForPalindrome(str) {
  if (str.length === 0) return false;
  let left = 0;
  let right = str.length - 1;
  while (left < right) {
    if (str[left] !== str[right]) return false;
    left++;
    right--;
  }
  return true;
}
// console.log(checkForPalindrome("RaceCar"));

//Method -4
function isPalindrome(str) {
  if (str.length === 0) return false;
  let reversedStr = "";
  for (let i = str.length - 1; i >= 0; i--) {
    console.log(str[i]);
    reversedStr += str[i];
  }
  return reversedStr.toLowerCase() == str.toLowerCase();
}
console.log(isPalindrome("RaceCarr"));
