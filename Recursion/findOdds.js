function findOdds(arr) {
  if (!arr.length) return false;
  if (arr[0] % 2 !== 0) {
    return true;
  }

  findOdds(arr.slice(1));
}
findOdds([2324212, 324234, 12312322, 232]);
