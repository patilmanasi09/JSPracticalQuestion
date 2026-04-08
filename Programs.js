// 1. Prime Number
function isPrime(n) {
  if (n <= 1) return false;
  for (let i = 2; i < n; i++) {
    if (n % i === 0) return false;
  }
  return true;
}
console.log("Prime:", isPrime(7));


// 2. Reverse String
function reverse(str) {
  let res = "";
  for (let i = str.length - 1; i >= 0; i--) {
    res += str[i];
  }
  return res;
}
console.log("Reverse:", reverse("hello"));


// 3. Factorial
function factorial(n) {
  let fact = 1;
  for (let i = 1; i <= n; i++) {
    fact *= i;
  }
  return fact;
}
console.log("Factorial:", factorial(5));


// 4. Palindrome
function isPalindrome(str) {
  return str === str.split("").reverse().join("");
}
console.log("Palindrome:", isPalindrome("madam"));


// 5. Fibonacci
function fibonacci(n) {
  let a = 0, b = 1;
  let res = [];
  for (let i = 0; i < n; i++) {
    res.push(a);
    [a, b] = [b, a + b];
  }
  return res;
}
console.log("Fibonacci:", fibonacci(5));


// 6. Largest number
function largest(arr) {
  return Math.max(...arr);
}
console.log("Largest:", largest([1, 5, 3]));


// 7. Count vowels
function countVowels(str) {
  let count = 0;
  for (let ch of str) {
    if ("aeiouAEIOU".includes(ch)) count++;
  }
  return count;
}
console.log("Vowels:", countVowels("hello"));


// 8. Remove duplicates
function removeDup(arr) {
  return [...new Set(arr)];
}
console.log("Remove Dup:", removeDup([1, 2, 2, 3]));


// 9. Sort array
function sortArr(arr) {
  return arr.sort((a, b) => a - b);
}
console.log("Sorted:", sortArr([3, 1, 2]));


// 10. Sum of array
function sum(arr) {
  return arr.reduce((a, b) => a + b, 0);
}
console.log("Sum:", sum([1, 2, 3]));


// 11. Even or Odd
function evenOdd(n) {
  return n % 2 === 0 ? "Even" : "Odd";
}
console.log("Even/Odd:", evenOdd(4));


// 12. Swap numbers
function swap(a, b) {
  [a, b] = [b, a];
  return [a, b];
}
console.log("Swap:", swap(1, 2));


// 13. Minimum number
function min(arr) {
  return Math.min(...arr);
}
console.log("Min:", min([5, 2, 8]));


// 14. Count words
function countWords(str) {
  return str.trim().split(/\s+/).length;
}
console.log("Words:", countWords("hello world"));


// 15. Capitalize first letter
function capitalize(str) {
  return str[0].toUpperCase() + str.slice(1);
}
console.log("Capitalize:", capitalize("hello"));


// 16. Anagram
function isAnagram(a, b) {
  return a.split("").sort().join("") === b.split("").sort().join("");
}
console.log("Anagram:", isAnagram("listen", "silent"));


// 17. Flatten array
function flatten(arr) {
  return arr.flat(Infinity);
}
console.log("Flatten:", flatten([1, [2, [3]]]));


// 18. Second largest
function secondLargest(arr) {
  let sorted = [...new Set(arr)].sort((a, b) => b - a);
  return sorted[1];
}
console.log("Second Largest:", secondLargest([1, 5, 3]));


// 19. Remove falsy values
function removeFalsy(arr) {
  return arr.filter(Boolean);
}
console.log("Remove Falsy:", removeFalsy([0, 1, false, 2]));


// 20. Calculator
function calc(a, b, op) {
  if (op === "+") return a + b;
  if (op === "-") return a - b;
  if (op === "*") return a * b;
  if (op === "/") return b !== 0 ? a / b : "Error";
}
console.log("Calc:", calc(10, 5, "+"));
// console.log("______________________________");

// // 1. Rotate array right by k steps
// function rotate(arr, k) {
//   k = k % arr.length;
//   return arr.slice(-k).concat(arr.slice(0, -k));
// }
// console.log("Rotate:", rotate([1, 2, 3, 4, 5], 2));


// // 2. Armstrong number
// function isArmstrong(num) {
//   let digits = num.toString().split("");
//   let power = digits.length;
//   let sum = digits.reduce((acc, d) => acc + Math.pow(d, power), 0);
//   return sum === num;
// }
// console.log("Armstrong:", isArmstrong(153));


// // 3. Remove falsy values
// function removeFalsy(arr) {
//   return arr.filter(Boolean);
// }
// console.log("Remove Falsy:", removeFalsy([0, 1, false, 2, "", 3]));


// // 4. Custom filter
// function myFilter(arr, callback) {
//   let res = [];
//   for (let i = 0; i < arr.length; i++) {
//     if (callback(arr[i])) {
//       res.push(arr[i]);
//     }
//   }
//   return res;
// }
// console.log("Custom Filter:", myFilter([1, 2, 3, 4], x => x > 2));


// // 5. Flatten object
// function flattenObject(obj, parent = "", res = {}) {
//   for (let key in obj) {
//     let newKey = parent ? parent + "." + key : key;
//     if (typeof obj[key] === "object" && obj[key] !== null) {
//       flattenObject(obj[key], newKey, res);
//     } else {
//       res[newKey] = obj[key];
//     }
//   }
//   return res;
// }
// console.log("Flatten Object:", flattenObject({ a: 1, b: { c: 2 } }));


// // 6. String permutations
// function permutations(str) {
//   if (str.length <= 1) return [str];
//   let result = [];
//   for (let i = 0; i < str.length; i++) {
//     let rest = str.slice(0, i) + str.slice(i + 1);
//     for (let p of permutations(rest)) {
//       result.push(str[i] + p);
//     }
//   }
//   return result;
// }
// console.log("Permutations:", permutations("ab"));


// // 7. Merge two sorted arrays
// function merge(a, b) {
//   let i = 0, j = 0, res = [];
//   while (i < a.length && j < b.length) {
//     res.push(a[i] < b[j] ? a[i++] : b[j++]);
//   }
//   return res.concat(a.slice(i), b.slice(j));
// }
// console.log("Merge:", merge([1, 3, 5], [2, 4, 6]));


// // 8. Unique characters
// function hasUnique(str) {
//   return new Set(str).size === str.length;
// }
// console.log("Unique chars:", hasUnique("abc"));


// // 9. Number to Roman
// function toRoman(num) {
//   const map = [
//     [1000,"M"],[900,"CM"],[500,"D"],[400,"CD"],
//     [100,"C"],[90,"XC"],[50,"L"],[40,"XL"],
//     [10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]
//   ];
//   let res = "";
//   for (let [val, sym] of map) {
//     while (num >= val) {
//       res += sym;
//       num -= val;
//     }
//   }
//   return res;
// }
// console.log("Roman:", toRoman(58));


// // 10. Simple calculator
// function calc(a, b, op) {
//   if (op === "+") return a + b;
//   if (op === "-") return a - b;
//   if (op === "*") return a * b;
//   if (op === "/") return b !== 0 ? a / b : "Error";
// }
// console.log("Calc:", calc(10, 5, "*"));


// // 11. Chunk array
// function chunk(arr, size) {
//   let res = [];
//   for (let i = 0; i < arr.length; i += size) {
//     res.push(arr.slice(i, i + size));
//   }
//   return res;
// }
// console.log("Chunk:", chunk([1, 2, 3, 4, 5], 2));


// // 12. Sum of digits
// function sumDigits(num) {
//   return num.toString().split("").reduce((a, b) => a + +b, 0);
// }
// console.log("Sum digits:", sumDigits(123));


// // 13. Count occurrences
// function count(arr, val) {
//   return arr.reduce((acc, x) => x === val ? acc + 1 : acc, 0);
// }
// console.log("Count:", count([1, 2, 2, 3], 2));


// // 14. Check arrays equal
// function arraysEqual(a, b) {
//   if (a.length !== b.length) return false;
//   return a.every((v, i) => v === b[i]);
// }
// console.log("Arrays equal:", arraysEqual([1,2], [1,2]));


// // 15. Debounce
// function debounce(fn, delay) {
//   let timer;
//   return function(...args) {
//     clearTimeout(timer);
//     timer = setTimeout(() => fn.apply(this, args), delay);
//   };
// }
// const d = debounce(() => console.log("Debounced!"), 500);
// d();


// // 16. Promise.all simulation
// async function myPromiseAll(promises) {
//   let res = [];
//   let count = 0;
//   return new Promise((resolve, reject) => {
//     promises.forEach((p, i) => {
//       Promise.resolve(p)
//         .then(val => {
//           res[i] = val;
//           count++;
//           if (count === promises.length) resolve(res);
//         })
//         .catch(reject);
//     });
//   });
// }
// myPromiseAll([Promise.resolve(1), Promise.resolve(2)])
//   .then(r => console.log("PromiseAll:", r));


// // 17. Memoized Fibonacci
// function memoFib() {
//   let cache = {};
//   return function fib(n) {
//     if (n in cache) return cache[n];
//     if (n <= 1) return n;
//     return cache[n] = fib(n-1) + fib(n-2);
//   };
// }
// const fib = memoFib();
// console.log("Memo Fib:", fib(6));
