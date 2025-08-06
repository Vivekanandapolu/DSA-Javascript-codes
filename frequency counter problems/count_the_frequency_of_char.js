function count_the_frequency_of_char(str) {
  if (str.length === 0) return {};
  let frequencyCounterObj = {};
  let arr = [];
  for (let i of str.toLowerCase()) {
    let code = i.charCodeAt(0);
    if (code >= 97 && code <= 122) {
      frequencyCounterObj[i] = (frequencyCounterObj[i] || 0) + 1;
    }
  }
  return frequencyCounterObj;
}

count_the_frequency_of_char("vivek  %&^%^%^%&^%&%&%^&567567   anandareddy");
