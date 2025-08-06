// function reverse1(str) {
//   //     if (str.length === 0) return "";
//   //   return str[str.length - 1] + reverse(str.slice(0, -1));
//   let x = str.split("").reverse().join("");
//   return reverse1(x);
// }

// // reverse("vivek");
// console.log(reverse1("vivek")); // keviv

function isReallyAlpha(char) {
  let code = char.charCodeAt(0);
  if (code >= 45 && code <= 57) {
    return "It is a Number";
  } else if (code >= 97 && code <= 122) {
    return "It is a small alphabet";
  } else if (code >= 65 && code <= 90) {
    return "It is a Big Alpabet";
  } else {
    return "It is a special Character";
  }
}
console.log(isReallyAlpha("A"));
