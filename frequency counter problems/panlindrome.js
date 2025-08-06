function isPalindrome(x) {
  x = x.toString();
  if (!x.length) return false;
  if (x.length === 1) return true;

  let left = 0;
  let right = x.length - 1;
  while (left < right) {
    if (x[left] !== x[right]) {
      return false;
    }
    left++;
    right--;
  }
  return true;
}

console.log(isPalindrome(10001));
