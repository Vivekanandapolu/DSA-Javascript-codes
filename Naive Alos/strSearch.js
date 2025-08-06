function strSearch(str, val) {
  if (str.length < val.length) return 0;
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    for (let j = 0; j < val.length; j++) {
      if (str[i] !== val[j]) {
        j = 0;
        break;
      }
    }
  }

  return count;
}

strSearch("vivekek", "ek");
