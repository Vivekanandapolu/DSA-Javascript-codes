function validAnagram(str1, str2) {
  if (str1.length !== str2.length) return false;
  let counter = new Map();
  for (let i of str1) {
    counter.set(i, (counter.get(i) || 0) + 1);
  }
  for (let i of str2) {
    if (!counter.get(i)) {
      return false;
    }
    counter.set(i, (counter.get(i) || 0) + 1);
  }
  return true;
}

console.log(validAnagram("vivek", "kkvie"));
