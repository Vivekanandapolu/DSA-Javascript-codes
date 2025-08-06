function validAnagram(str1, str2) {
  if (str1.length !== str2.length) return false;
  let counter = {};
  for (let i of str1) counter[i] = (counter[i] || 0) + 1;

  for (let j of str2) {
    if (!counter[j]) return false;
    counter[j]--;
  }
  return true;
}

console.log(validAnagram("cinema", "iceman"));
