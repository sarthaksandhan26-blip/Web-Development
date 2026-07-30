// =======================
// Ans 1 - First N Elements
// =======================
let arr1 = [7, 9, 0, -2];
let n1 = 3;

let ans1 = arr1.slice(0, n1);
console.log("Ans 1:", ans1);


// =======================
// Ans 2 - Last N Elements
// =======================
let arr2 = [7, 9, 0, -2];
let n2 = 3;

let ans2 = arr2.slice(arr2.length - n2);
console.log("Ans 2:", ans2);


// =======================
// Ans 3 - Check Empty String
// =======================
let str1 = prompt("Please enter a string");

if (str1.length === 0) {
    console.log("String is empty");
} else {
    console.log("String is not empty");
}


// =======================
// Ans 4 - Check Lowercase Character
// =======================
let str2 = "ApNaCoLlEgE";
let idx = 3;

if (str2[idx] === str2[idx].toLowerCase()) {
    console.log("Character is lowercase");
} else {
    console.log("Character is not lowercase");
}


// =======================
// Ans 5 - Trim Spaces
// =======================
let str3 = prompt("Please enter a string");

console.log("Original string =", str3);
console.log("String without spaces =", str3.trim());


// =======================
// Ans 6 - Check Element Exists in Array
// =======================
let arr3 = ["hello", 'a', 23, 64, 99, -6];
let item = 64;

if (arr3.indexOf(item) !== -1) {
    console.log("Element exists in array");
} else {
    console.log("Element doesn't exist in array");
}