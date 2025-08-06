function checkpalindorme(str) {
  if (str.length <= 1) return true;
  let i = 0,
    j = str.length - 1;
  while (i < j) {
    if (str[i] !== str[j]) return false;
    i++;
    j--;
  }
  return true;
}
console.log(checkpalindorme("mam"));

function checkpalindorme(str) {
  if (str.length <= 1) return true;
  let i = 0,
    j = str.length - 1;
  while (i < j) {
    if (str[i] !== str[j]) return false;
    i++;
    j--;
  }
  return true;
}
console.log(checkpalindorme("mam"));
