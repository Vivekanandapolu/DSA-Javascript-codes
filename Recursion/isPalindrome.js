// function isPalindrome(str) {
//   if (str.length <= 1) return true;
//   if (str[0] !== str[str.length - 1]) return false;
//   if (str === "") return false;
//   return isPalindrome(str.slice(1, -1));
// }
// isPalindrome("awesome");

function isPalindrome(str) {
  //   console.log(str[0], "?????????????", str[str.length - 1]);
  if (str[0] === str[str.length - 1]) return true;
  else return false;
  //   console.log(str, "===", str.split("").reverse().join(""));
  //   if (str === str.split("").reverse().join("")) return true;
  //   else return false;
}
console.log(isPalindrome("awesome"));
