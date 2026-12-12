// variables of different data types
let myName = "Zaki";
let age = 21;
let isStudent = true;
let phone;
let marks = null;

// checking data types using typeof
console.log(typeof myName);
console.log(typeof age);
console.log(typeof isStudent);
console.log(typeof phone);
console.log(typeof marks);

// converting string to number
let strNumber = "50";
let convertedNum = Number(strNumber);
console.log(convertedNum);
console.log(typeof convertedNum);

// converting number to string
let price = 250;
let convertedStr = String(price);
console.log(convertedStr);
console.log(typeof convertedStr);

// converting string to boolean
let userInput = "hello";
let convertedBool = Boolean(userInput);
console.log(convertedBool);
console.log(typeof convertedBool);

// converting non-numeric string to number
let wrongNum = Number("zaki");
console.log(wrongNum);
// observation: converting letters into number gives NaN (Not a Number)

// converting 0 and 1 to boolean
let zeroBool = Boolean(0);
let oneBool = Boolean(1);
console.log(zeroBool);
console.log(oneBool);
// observation: 0 gives false and 1 gives true when converted to boolean
