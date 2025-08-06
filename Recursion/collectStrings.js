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

function collectStrings(obj) {
  let strArr = [];
  for (let key in obj) {
    let value = obj[key];
    if (typeof value === "string") {
      strArr.push(value);
    } else if (
      typeof value === "object" &&
      !Array.isArray(value) &&
      value !== null
    ) {
      strArr.push(...collectStrings(value));
    }
  }
  return strArr;
}

console.log(typeof null);
collectStrings(obj); // ["foo", "bar", "baz"])
