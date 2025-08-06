function longestWord(arr) {
  if (arr.length === 0) return "";
  let restArr = longestWord(arr.slice(1));
  return arr[0].length >= restArr.length ? arr[0] : restArr;
}

longestWord(["vivek", "Ananada", "reddy", "polu"]);
