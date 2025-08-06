function findDifferChar(str1, str2) {
  let frequencycounter = new Map();
  for (let i of str1) {
    frequencycounter.set(i, (frequencycounter.get(i) || 0) + 1);
  }
  for (let char of str2) {
    if (!frequencycounter.get(char)) {
      return char;
    }
    frequencycounter.set(char, frequencycounter.get(char) - 1);
  }
  return null;
}
console.log(findDifferChar("vimek", "kivve"));
