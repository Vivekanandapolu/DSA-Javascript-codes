function check_two_arrays_has_same_square_val(arr1, arr2) {
  if (arr1.length !== arr2.length) return false;
  let lookUp = {};
  for (let i of arr2) {
    lookUp[i] = (lookUp[i] || 0) + 1;
  }
  for (let val of arr1) {
    let squared = val * val;
    if (!lookUp[squared]) {
      return false;
    }
    lookUp[squared]--;
  }
  return true;
}
console.log(check_two_arrays_has_same_square_val([1, 2, 3, 4], [1, 4, 9, 16]));
