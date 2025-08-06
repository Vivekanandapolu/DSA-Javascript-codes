var middleNode = function (head) {
  if (head.length === 0) return [];
  let middle =
    head.length % 2 == 0
      ? head.length / 2 + 1 - 1
      : Math.ceil(head.length / 2) - 1;
  return head.slice(middle);
};

console.log(middleNode([1, 2, 3, 4, 5]));
console.log(5 / 2);
