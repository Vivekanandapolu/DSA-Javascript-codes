const obj = {
  stuff: "foo",
  data: {
    val: {
      thing: {
        info: "bar",
        moreInfo: {
          evenMoreInfo: {
            weMadeIt: "baz",
          },
        },
      },
    },
  },
};

function collectStrs(obj) {
  let strings = [];
  for (let i in obj) {
    if (typeof obj[i] === "string") {
      strings.push(obj[i]);
    } else if (
      typeof obj[i] === "object" &&
      !Array.isArray(obj[i]) &&
      obj[i] != null
    ) {
      strings.push(...collectStrs(obj[i]));
    }
  }
  return strings;
}
console.log(collectStrs(obj));
